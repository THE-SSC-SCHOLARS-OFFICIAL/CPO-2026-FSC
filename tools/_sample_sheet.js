// dev helper: build a sample sheet html from real data (used for testing)  node tools/_sample_sheet.js m001 MATH out.html
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..');
global.window=global; global.document=undefined;
global.HUB_CONFIG=eval('('+fs.readFileSync(root+'/assets/config.js','utf8').replace(/^[\s\S]*?window\.HUB_CONFIG\s*=/,'').replace(/;\s*$/,'')+')');
const katex=require(process.env.KATEX||'/home/claude/fontsrc/node_modules/katex');
const [,, code='m001', sec='MATH', out='/tmp/sample.html']=process.argv;
global.window=global; global.document={createElement:()=>({}),head:{appendChild(){}},addEventListener(){}}; global.localStorage={getItem(){return null}};
new vm.Script(fs.readFileSync(root+'/assets/common.js','utf8')).runInThisContext();
vm.runInThisContext(fs.readFileSync(root+`/data/${code[0]=='c'?'chap':'mocks'}/${code}.js`,'utf8'));
const H=global.HubCommon, t=global.HUB_DATA[code];
const b=H.buildTest(t, code[0]=='c'?'CH':sec, '2026');
// fake an attempt: answer every 3rd right, every 4th wrong
const st={q:b.questions.map((q,i)=>({selected:i%3==0?q.answer:(i%4==0?(q.answer=='1'?'2':'1'):null),status:i%7==0?'markedans':'answered',t:20+(i*7)%90})),finishedAt:Date.now()};
const sec0=b.cfg.sections;
const res={score:42,maxMarks:b.questions.length*2,correct:9,wrong:5,unattempt:11,accuracy:64.3,timeTaken:900,total:b.questions.length,
 sections:sec0.map(s=>({name:s.name,total:s.count,correct:9,wrong:5,unattempt:11,score:42,maxMarks:s.count*2,accuracy:64.3,qualifying:false}))};
global.katex=katex;
const S=require(root+'/assets/sheet.js');
const spec=S.attemptSpec(b.cfg,b.questions,st,res,{lang:process.env.LANG2||'en'});
const css=['/assets/fonts/fonts.css','/assets/vendor/katex/katex.min.css','/assets/sheet.css'].map(f=>fs.readFileSync(root+f,'utf8'));
// make font urls absolute file paths for the test
css[0]=css[0].replace(/url\(([^)]+)\)/g,(m,u)=>`url(file://${root}/assets/fonts/${u})`);
css[1]=css[1].replace(/url\(fonts\//g,`url(file://${root}/assets/vendor/katex/fonts/`);
fs.writeFileSync(out,S.buildHtml(spec,{css:css.join('\n'),katex}));
console.log('written',out,spec.items.length,'items');
