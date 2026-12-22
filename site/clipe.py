"""Transforma um trecho de vídeo no "gif" de uma modalidade (mp4 mudo, leve, em loop).

    python site/clipe.py video.mp4 danca --inicio 12 --duracao 7

Gera docs/assets/video/aulas/danca.mp4 e a capa danca.jpg. Depois rode: node site/build.mjs
--corte 0.05:0.55  usa só essa faixa da altura (útil para tirar legendas gravadas no vídeo).
--inicio e --duracao aceitam vários trechos: --inicio 21,16.2 --duracao 3,2.5
"""
import argparse
import pathlib
import shutil
import subprocess


def achar_ffmpeg():
    if shutil.which('ffmpeg'):
        return 'ffmpeg'
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError:
        raise SystemExit('ffmpeg não encontrado. Instale com: pip install imageio-ffmpeg')


p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
p.add_argument('video')
p.add_argument('nome', help='slug da modalidade, igual ao nome do arquivo .json')
p.add_argument('--inicio', default='0')
p.add_argument('--duracao', default='7')
p.add_argument('--corte', default='0:1', help='início:fim da faixa vertical, de 0 a 1')
p.add_argument('--largura', type=int, default=720)
a = p.parse_args()

inicios = [float(x) for x in a.inicio.split(',')]
duracoes = [float(x) for x in a.duracao.split(',')]
if len(duracoes) == 1:
    duracoes *= len(inicios)
if len(duracoes) != len(inicios):
    raise SystemExit('--inicio e --duracao precisam ter a mesma quantidade de trechos')
y0, y1 = (float(x) for x in a.corte.split(':'))

partes = ''.join(
    f'[0:v]trim={i}:{i + d},setpts=PTS-STARTPTS[p{n}];' for n, (i, d) in enumerate(zip(inicios, duracoes)))
juntos = ''.join(f'[p{n}]' for n in range(len(inicios)))
filtro = (f'{partes}{juntos}concat=n={len(inicios)}:v=1,crop=iw:ih*{y1 - y0:.4f}:0:ih*{y0:.4f},'
          f'scale={a.largura}:-2,fps=25[v]')

destino = pathlib.Path(__file__).resolve().parent.parent / 'docs/assets/video/aulas'
destino.mkdir(parents=True, exist_ok=True)
mp4, jpg = destino / f'{a.nome}.mp4', destino / f'{a.nome}.jpg'
ff = achar_ffmpeg()
subprocess.run([ff, '-v', 'error', '-y', '-i', a.video, '-filter_complex', filtro, '-map', '[v]', '-an',
                '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-pix_fmt', 'yuv420p',
                '-movflags', '+faststart', str(mp4)], check=True)
subprocess.run([ff, '-v', 'error', '-y', '-i', str(mp4), '-frames:v', '1', '-update', '1', '-q:v', '4', str(jpg)], check=True)
print(f'{mp4.name}: {mp4.stat().st_size // 1024} KB')
