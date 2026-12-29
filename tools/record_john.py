import json,re,sys,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
ch=int(sys.argv[1]);name=sys.argv[2]
voice,speed={'grace-ann':('af_heart',0.92),'iron-john':('am_michael',0.9)}[name]
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
verses=json.load(open('LPM-IBA/kjv.json'))[42][1][ch-1]
audio=[];starts=[];n=0
def say(t,pause):
    global n
    x,r=k.create(t,voice=voice,speed=speed,lang='en-us')
    audio.extend([x,np.zeros(int(r*pause),dtype=x.dtype)]);n+=len(x)+int(r*pause);return r
r=say('John, chapter %d.'%ch,0.6)
for v in verses:
    starts.append(round(n/r,2))
    say(re.sub(r'[\[\]{}]','',v).replace('LORD','Lord'),0.45)
sf.write('t.wav',np.concatenate(audio),r)
base='out/%s-%d'%(name,ch)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','t.wav','-ac','1','-b:a','32k',base+'.mp3'],check=True)
json.dump(starts,open(base+'.json','w'))
