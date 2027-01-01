"""Writes music/*.mp3 from tools/compose.js. Needs: pip install playwright lameenc numpy
Each file holds the loop plus PAD seconds of its own end and start, so that it repeats without a click."""
import base64, pathlib
import lameenc, numpy as np
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
RATE, PAD = 32000, 0.25
with sync_playwright() as p:
    page = p.chromium.launch().new_page()
    page.add_script_tag(path=str(ROOT / "tools/compose.js"))
    for name in page.evaluate("COMPOSER.noms"):
        raw = page.evaluate("""async n=>{const r=await COMPOSER.rendre(n),b=new Uint8Array(r.son.buffer);let s='';
          for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(s)}""", name)
        a = np.frombuffer(base64.b64decode(raw), dtype=np.float32)
        n = int(PAD * RATE); a = np.concatenate([a[-n:], a, a[:n]])
        enc = lameenc.Encoder(); enc.set_bit_rate(64); enc.set_in_sample_rate(RATE); enc.set_channels(1); enc.set_quality(2); enc.silence()
        out = enc.encode((np.clip(a, -1, 1) * 32767).astype("<i2").tobytes()) + enc.flush()
        (ROOT / "music" / f"{name}.mp3").write_bytes(out)
        print(f"{name}: {(len(a) - 2 * n) / RATE} s, {len(out) // 1024} KB")
