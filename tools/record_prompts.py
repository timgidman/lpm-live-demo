# Iron John reads the menu words. Usage: record_prompts.py texts.json  (model files in the current folder)
import json,re,sys,subprocess,os,soundfile as sf
from kokoro_onnx import Kokoro
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));out=root+'/prompt-audio';os.makedirs(out,exist_ok=True)
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin');index={}
norm=lambda t:re.sub(r'[^a-z0-9]','',t.lower())
for t in json.load(open(sys.argv[1])):
    key=norm(t)
    if not key or key in index:continue
    say=re.sub(r'[^\w\s.,;:!?\'’"()&-]',' ',t).replace('LORD','Lord').strip()
    try:x,r=k.create(say,voice='am_michael',speed=0.9,lang='en-us')
    except Exception as e:print('skip',t[:40],e);continue
    n=len(index);sf.write('p.wav',x,r)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','p.wav','-ac','1','-b:a','32k','%s/%d.mp3'%(out,n)],check=True)
    index[key]=n
json.dump(index,open(out+'/index.json','w'),separators=(',',':'))
print(len(index))
