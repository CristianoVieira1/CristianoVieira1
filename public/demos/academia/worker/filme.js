/* Separa e decodifica todos os quadros do filme uma vez, fora da página principal. */
importScripts('mp4box.all.min.js');
self.onmessage = async ({data: {url}}) => {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('film HTTP ' + res.status);
    const buf = await res.arrayBuffer();
    const {track, samples, description} = await new Promise((ok, fail) => {
      const mp4 = MP4Box.createFile(), got = [];
      let track, description;
      mp4.onError = fail;
      mp4.onReady = info => {
        track = info.videoTracks[0];
        const entry = mp4.getTrackById(track.id).mdia.minf.stbl.stsd.entries.find(e => e.avcC);
        const ds = new DataStream(undefined, 0, DataStream.BIG_ENDIAN);
        entry.avcC.write(ds);
        description = new Uint8Array(ds.buffer, 8); // pula o cabeçalho da caixa
        mp4.setExtractionOptions(track.id, null, {nbSamples: 1e6});
        mp4.start();
      };
      mp4.onSamples = (id, user, s) => {
        got.push(...s);
        if (got.length >= track.nb_samples) ok({track, samples: got, description});
      };
      buf.fileStart = 0;
      mp4.appendBuffer(buf);
      mp4.flush();
    });
    postMessage({meta: true, n: samples.length, fps: samples.length / (track.duration / track.timescale)});

    const cv = new OffscreenCanvas(1280, 720), ctx = cv.getContext('2d', {alpha: false});
    const jobs = [];
    let i = 0, failed;
    const dec = new VideoDecoder({
      output(frame) {
        const n = i++;
        ctx.drawImage(frame, 0, 0, 1280, 720);
        frame.close();
        jobs.push(cv.convertToBlob({type: 'image/jpeg', quality: .86}).then(blob => postMessage({i: n, blob})));
      },
      error(e) { failed = e; }
    });
    dec.configure({codec: track.codec, codedWidth: track.video.width, codedHeight: track.video.height, description});
    for (const s of samples) dec.decode(new EncodedVideoChunk({
      type: s.is_sync ? 'key' : 'delta',
      timestamp: s.cts * 1e6 / s.timescale,
      duration: s.duration * 1e6 / s.timescale,
      data: s.data
    }));
    await dec.flush();
    if (failed) throw failed;
    await Promise.all(jobs);
    postMessage({done: true});
  } catch (e) { postMessage({error: String(e && e.message || e)}); }
};
