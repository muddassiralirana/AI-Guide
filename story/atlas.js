(() => {
 const groups = {
   Capability: [
     ['Narrow AI','ANI','One specialized task, done well.','Today’s deployed systems: translation, ranking, medical imaging, game engines. They do not carry general understanding across unrelated jobs.','rings',1,'assets/narrow-ai.jpg'],
     ['Artificial General Intelligence','AGI','Human-level skill across many intellectual tasks.','A research goal: a system that can learn, transfer, and reason in new domains the way a person can. No widely accepted AGI exists today.','sun',6,'assets/agi.jpg'],
     ['Artificial Superintelligence','ASI','Capability beyond the best human minds.','A hypothetical later stage after AGI, often discussed in safety research. It is not a current product category.','fire',6,'assets/asi.jpg']
   ],
   Functionality: [
     ['Reactive machines','No memory of the past','Respond only to the current input.','Classic game engines and simple controllers map a situation to an action. They do not store experience for later use.','beam',1,'assets/narrow-ai.jpg'],
     ['Limited memory','Learns from recent data','Uses stored observations to improve the next decision.','Most modern AI, including self-driving stacks and chat models with a context window, lives here.','phase',2,'assets/machine-learning.jpg'],
     ['Theory of mind','Models other agents','Would infer beliefs, goals, and emotions of people or other systems.','An active research direction in robotics and social AI. Current systems only approximate pieces of this.','rings',6,'assets/agi.jpg'],
     ['Self-aware AI','A model of itself','Would hold a representation of its own state, limits, and identity.','A speculative class in textbooks. It is not an achieved engineering milestone.','bolt',6,'assets/asi.jpg']
   ],
   Learning: [
     ['Supervised learning','Labels teach the mapping','Learns from input–output pairs.','Spam filters, credit scoring, and image classifiers train on examples that already have the correct answer.','beam',2,'assets/machine-learning.jpg'],
     ['Unsupervised learning','Finds structure alone','Groups or compresses data without labels.','Clustering customers, discovering topics, and learning embeddings often start here.','rings',2,'assets/machine-learning.jpg'],
     ['Semi-supervised learning','Few labels, many examples','Mixes a small labeled set with a large unlabeled set.','Useful when labeling is expensive, such as medical scans or legal documents.','phase',2,'assets/machine-learning.jpg'],
     ['Self-supervised learning','The data labels itself','Hides part of the input and asks the model to recover it.','This is how large language and vision models pretrain on raw text and images.','bolt',3,'assets/deep-learning.jpg'],
     ['Reinforcement learning','Reward shapes behavior','An agent acts, receives reward, and updates a policy.','Used in games, robotics, recommendation, and aligning some language models with human feedback.','fire',2,'assets/machine-learning.jpg'],
     ['Transfer learning','Reuse a trained model','Starts from knowledge learned on one task and adapts it to another.','Fine-tuning a pretrained vision or language model is the everyday form of this idea.','phase',3,'assets/deep-learning.jpg'],
     ['Online learning','Updates as data arrives','Keeps training while the system is in use.','Fraud detection and ranking systems often refresh from a live stream.','beam',2,'assets/machine-learning.jpg'],
     ['Federated learning','Train without pooling raw data','Devices compute updates locally and share only model changes.','Used when privacy or regulation keeps data on phones, hospitals, or banks.','rings',2,'assets/machine-learning.jpg']
   ],
   Architectures: [
     ['Perceptron','The first neural unit','A weighted sum plus a threshold.','The historical seed of neural networks. Stacked perceptrons become multilayer networks.','beam',3,'assets/deep-learning.jpg'],
     ['Multilayer perceptron','Dense layers','Fully connected layers that learn nonlinear mappings.','Still used for tabular data and as building blocks inside larger models.','rings',3,'assets/deep-learning.jpg'],
     ['Convolutional network','CNN','Scans local patterns across space.','The classic architecture for images, video frames, and some audio spectrograms.','phase',3,'assets/deep-learning.jpg'],
     ['Recurrent network','RNN','Keeps a hidden state across a sequence.','Early sequence models for text and speech. Later largely replaced by attention models.','bolt',3,'assets/deep-learning.jpg'],
     ['LSTM','Long short-term memory','A gated recurrent cell that remembers longer context.','Important in speech and language before transformers became dominant.','phase',3,'assets/deep-learning.jpg'],
     ['Transformer','Attention is the core','Relates every token to every other token in a window.','The architecture behind modern language models, many vision models, and multimodal systems.','sun',3,'assets/deep-learning.jpg'],
     ['Autoencoder','Compress then rebuild','Learns a compact code of the input.','Used for denoising, anomaly detection, and as a latent space for generation.','rings',3,'assets/deep-learning.jpg'],
     ['Graph neural network','Learns on relations','Passes messages along nodes and edges.','Molecules, social networks, knowledge graphs, and recommendation graphs.','bolt',3,'assets/deep-learning.jpg']
   ],
   Fields: [
     ['Natural language processing','NLP','Language understanding and generation.','Search, translation, summarization, assistants, and document analysis.','beam',5,'assets/generative-ai.jpg'],
     ['Computer vision','Seeing from pixels','Detects, segments, and describes images and video.','Medical imaging, inspection, autonomous perception, and photo tools.','phase',3,'assets/deep-learning.jpg'],
     ['Speech AI','Listen and speak','Turns audio into text, and text into voice.','Captions, call centers, voice assistants, and dubbing.','rings',5,'assets/generative-ai.jpg'],
     ['Robotics','Sense, plan, act','Connects perception to physical movement.','Warehouse arms, drones, surgical aids, and mobile robots.','fire',7,'assets/atlas.jpg'],
     ['Expert systems','Rules and knowledge bases','Encodes specialist if-then knowledge.','An earlier AI tradition still used in some diagnostic and compliance tools.','beam',0,'assets/symbolic-ai.jpg'],
     ['Knowledge graphs','Facts as a network','Stores entities and relations for query and reasoning.','Search, recommendation, and enterprise data integration.','rings',7,'assets/atlas.jpg'],
     ['Recommender systems','Predict preference','Ranks items a person may want next.','Shops, video, music, and news feeds.','phase',1,'assets/narrow-ai.jpg'],
     ['Multimodal AI','Many senses at once','Joins text, image, audio, and sometimes action.','Models that can describe a photo, follow a diagram, or edit from a spoken request.','sun',5,'assets/generative-ai.jpg']
   ],
   Generative: [
     ['Large language model','LLM','Predicts and generates text from context.','Chat assistants, coding tools, and document drafting. Quality depends on data, training, and evaluation.','bolt',5,'assets/generative-ai.jpg'],
     ['Diffusion model','Noise to image','Learns to reverse a gradual noising process.','The main family behind many current image and video generators.','phase',5,'assets/generative-ai.jpg'],
     ['GAN','Generator vs critic','Two networks compete: one creates, one judges.','An earlier breakthrough for realistic images, still used in some specialized tools.','fire',5,'assets/generative-ai.jpg'],
     ['VAE','Variational autoencoder','Learns a smooth latent space for sampling.','Useful for controlled generation and representation learning.','rings',5,'assets/generative-ai.jpg'],
     ['Code model','Programs as language','Generates, completes, and explains source code.','Pair-programming assistants and test generation.','beam',5,'assets/generative-ai.jpg'],
     ['Audio generation','Sound from a prompt','Creates speech, music, or effects.','Voice cloning, scoring, and sound design, with consent and rights issues attached.','sun',5,'assets/generative-ai.jpg']
   ],
   Agents: [
     ['AI agent','Perceive, decide, act','A loop that uses tools and memory to pursue a goal.','Assistants that browse, call APIs, write files, or operate software.','bolt',7,'assets/atlas.jpg'],
     ['Retrieval-augmented generation','RAG','Looks up documents before answering.','Grounds a language model in a private corpus, reducing some hallucinations.','phase',5,'assets/generative-ai.jpg'],
     ['Tool use','Calls external functions','Lets a model search, calculate, or run code.','Turns a text model into a system that can check facts and take steps.','beam',7,'assets/atlas.jpg'],
     ['Planning','Break a goal into steps','Chooses a sequence of actions toward an objective.','Robotics, logistics, and agent workflows.','rings',7,'assets/atlas.jpg'],
     ['Memory','Keep useful context','Stores notes, embeddings, or past actions.','Needed when a task lasts longer than one prompt.','phase',7,'assets/atlas.jpg']
   ],
   Safety: [
     ['Alignment','Match human intent','The problem of making systems pursue the goals people actually want.','Includes specification, evaluation, and oversight as capability grows.','rings',6,'assets/agi.jpg'],
     ['Bias and fairness','Unequal outcomes','Models can inherit skew from data and design choices.','Measured across groups, then reduced with data, constraints, and review.','beam',7,'assets/atlas.jpg'],
     ['Hallucination','Fluent but false','A model states something unsupported as if it were true.','Mitigated with retrieval, citations, tools, and human review.','fire',5,'assets/generative-ai.jpg'],
     ['Privacy','Protect personal data','Training and prompts can expose sensitive information.','Handled with minimization, access control, and techniques such as federated learning.','phase',7,'assets/atlas.jpg'],
     ['Robustness','Stay reliable under shift','Performance should hold when inputs change or are attacked.','Adversarial examples, distribution shift, and jailbreaks are common tests.','bolt',7,'assets/atlas.jpg'],
     ['Interpretability','Explain the decision','Methods that show why a model produced an output.','Important in medicine, credit, and any high-stakes use.','sun',7,'assets/atlas.jpg']
   ],
   Foundations: [
     ['Symbolic AI','Rules and logic','Intelligence as explicit symbols and inference.','The classical tradition: search, planning, theorem proving, and expert systems.','beam',0,'assets/symbolic-ai.jpg'],
     ['Neural AI','Learn from examples','Intelligence as weighted networks trained on data.','The tradition behind deep learning and most current breakthroughs.','sun',3,'assets/neural-mind.jpg'],
     ['Token','A unit of text','A word piece, character, or byte the model reads.','Language models operate on tokens, then map them back to text.','phase',5,'assets/generative-ai.jpg'],
     ['Embedding','Meaning as a vector','A list of numbers that places similar items nearby.','Used for search, clustering, recommendation, and as the first layer of many models.','rings',3,'assets/deep-learning.jpg'],
     ['Attention','Focus on what matters','A mechanism that weighs which parts of the input to use.','The key idea inside transformers.','bolt',3,'assets/deep-learning.jpg'],
     ['Training vs inference','Learn, then use','Training updates weights. Inference runs the frozen model.','Most user-facing products spend their time in inference.','beam',2,'assets/machine-learning.jpg'],
     ['GPU and accelerators','The compute layer','Hardware that multiplies the matrices neural nets need.','Scale of compute is one reason modern models became possible.','fire',7,'assets/atlas.jpg'],
     ['Evaluation','Measure before trust','Benchmarks, human review, and real-world tests.','A model is only as reliable as the tests that match its actual use.','rings',7,'assets/atlas.jpg']
   ]
 };
 const sources = {
   default: ['Stanford Encyclopedia of Philosophy · Artificial Intelligence','https://plato.stanford.edu/entries/artificial-intelligence/'],
   Capability: ['IBM · Types of artificial intelligence','https://www.ibm.com/think/topics/artificial-intelligence-types'],
   Functionality: ['IBM · Understanding the four types of AI','https://www.ibm.com/think/topics/artificial-intelligence-types'],
   Learning: ['Google Machine Learning Crash Course','https://developers.google.com/machine-learning/crash-course'],
   Architectures: ['Deep Learning book · Goodfellow, Bengio, Courville','https://www.deeplearningbook.org/'],
   Fields: ['Russell and Norvig · Artificial Intelligence: A Modern Approach','https://aima.cs.berkeley.edu/'],
   Generative: ['Stanford CRFM · Foundation models','https://crfm.stanford.edu/'],
   Agents: ['Lilian Weng · LLM powered autonomous agents','https://lilianweng.github.io/posts/2023-06-23-agent/'],
   Safety: ['NIST AI Risk Management Framework','https://www.nist.gov/itl/ai-risk-management-framework'],
   Foundations: ['Stanford Encyclopedia of Philosophy · Artificial Intelligence','https://plato.stanford.edu/entries/artificial-intelligence/']
 };
 const dialog=document.querySelector('#roster'), find=s=>dialog.querySelector(s);
 const portrait=find('#portrait'), search=find('input'), filter=find('select'), list=find('#roles');
 const rows=[];
 const provinces=['Foundations','Language','Vision','Learning','Generation','Robotics','Safety','Compute'];
 function territory(name,group){
   if(group==='Foundations'||name==='Symbolic AI'||name==='Expert systems')return 0;
   if(['Natural language processing','Large language model','Token','Speech AI','Retrieval-augmented generation'].includes(name))return 1;
   if(['Computer vision','Convolutional network','Multimodal AI'].includes(name))return 2;
   if(group==='Learning'||group==='Capability'&&name==='Narrow AI')return 3;
   if(group==='Generative'||group==='Architectures')return 4;
   if(['Robotics','AI agent','Planning','Tool use','Memory'].includes(name))return 5;
   if(group==='Safety'||name==='Artificial General Intelligence'||name==='Artificial Superintelligence'||name==='Theory of mind'||name==='Self-aware AI')return 6;
   return 7;
 }
 let selected;
 const box=find('#still');
 function framePortrait(){
   const img=box.querySelector('img');
   if(!img.naturalWidth||!box.clientWidth)return;
   img.style.cssText='width:100%;height:100%;left:0;top:0;object-fit:cover';
 }
 new ResizeObserver(framePortrait).observe(box);
 function preview(row){
   selected?.button.setAttribute('aria-pressed','false');
   selected=row;
   const {name,alias,blurb,detail,power,group,button,image,href,label}=row;
   button.setAttribute('aria-pressed','true');
   const still=find('#still img'), note=find('.note');
   still.hidden=true;
   still.alt=name;
   still.onload=()=>{still.hidden=false;framePortrait()};
   still.onerror=()=>{still.hidden=true};
   still.src=image;
   note.replaceChildren(detail);
   portrait.dataset.power=power;
   find('#locate').textContent='Atlas · '+provinces[row.region]+' ↗';
   find('#locate').onclick=()=>{dialog.close();window.visitAtlas(name)};
   portrait.dataset.name=name;
   const tone={
     'Narrow AI':'#7ee7ff','Artificial General Intelligence':'#e8c98a','Artificial Superintelligence':'#ffd27a',
     'Transformer':'#c9a0ff','Large language model':'#ff8ad4','Diffusion model':'#ff9a6b','Symbolic AI':'#8affbf'
   };
   portrait.style.setProperty('--tone',tone[name]||({bolt:'#78d9ff',beam:'#e0adff',fire:'#ffae46',rings:'#6cbbff',phase:'#57dfe3',sun:'#ffce52'})[power]);
   const energy=find('.energy');
   energy.replaceWith(energy.cloneNode());
   find('.identity small').textContent=alias||group;
   find('h3').textContent=name;
   find('.identity p').textContent=blurb;
   const credit=find('.identity a');
   credit.href=href;
   credit.textContent=label+' ↗';
 }
 for(const [group,members] of Object.entries(groups)){
   filter.add(new Option(group,group));
   const [label,href]=sources[group]||sources.default;
   for(const [name,alias,blurb,detail,power,shot,image] of members){
     const button=document.createElement('button'), sub=document.createElement('span');
     const row={button,group,name,alias,blurb,detail,power,image,label,href,region:territory(name,group),shot};
     rows.push(row);
     sub.textContent=alias;
     button.append(name,sub);
     button.onclick=button.onfocus=()=>preview(row);
     button.onpointerenter=e=>{if(e.pointerType==='mouse') preview(row)};
     button.setAttribute('aria-pressed','false');
   }
 }
 const districts=document.querySelector('#districts'),residents=document.querySelector('#residents');
 const planet=document.querySelector('#planet');
 const coords=[[-.09,-.21],[.22,-.65],[-.61,-.35],[.46,-.22],[-.52,.11],[.16,.21],[-.27,.60],[.60,.37]];
 const atlas=window.atlas={rows,provinces,current:0,selected:0,
   select(name){
     const row=rows.find(r=>r.name===name)||rows[0];
     atlas.current=row.region;atlas.selected=rows.indexOf(row);
     [...districts.children].forEach((btn,k)=>btn.setAttribute('aria-pressed',k===row.region));
     residents.querySelector('h3').textContent=provinces[row.region];
     const listEl=residents.querySelector('div');
     listEl.replaceChildren();
     rows.filter(r=>r.region===row.region).forEach((r,i)=>{
       if(i)listEl.append(' · ');
       const item=document.createElement(r===row?'strong':'span');
       item.textContent=r.name;
       listEl.append(item);
     });
     window.drawAgain?.();
   },
   layout(w,h,mobile,p,mx,my,time){
     planet.hidden=p<6.36;
     if(planet.hidden)return;
     const phase=Math.min(1,(p-6.36)/.56);
     const opacity=phase*phase*(3-2*phase);
     const cx=w*(mobile?.50:.64),cy=h*(mobile?.455:.5);
     const r=Math.min(w*(mobile?.425:.276),h*(mobile?.265:.386))*(.33+opacity*.67);
     const angle=.09*Math.sin(time*.36)+mx*.23+(1-opacity)*.46;
     planet.style.cssText='left:'+cx+'px;top:'+cy+'px;width:'+2*r+'px;opacity:'+opacity;
     const live=planet.classList.contains('live');
     coords.forEach(([x,y],i)=>{
       const z=Math.sqrt(Math.max(0,1-x*x-y*y));
       const u=live?x*Math.cos(angle)+z*Math.sin(angle):x;
       districts.children[i].style.transform='translate(-50%,-50%) translate('+(cx+r*u)+'px,'+(cy+r*y)+'px)';
     });
     return {cx,cy,r,angle,opacity};
   }
 };
 provinces.forEach((name,k)=>{
   const b=document.createElement('button'), local=rows.filter(r=>r.region===k);
   b.setAttribute('aria-label',name+' — '+local.map(r=>r.name).join(', '));
   b.title=name;
   b.onclick=b.onfocus=()=>atlas.select(local[0].name);
   b.onpointerenter=e=>{if(e.pointerType==='mouse')b.onclick()};
   districts.append(b);
 });
 atlas.select('Narrow AI');
 const clean=str=>str.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,' ').trim();
 function refresh(){
   const visible=rows.filter(r=>(!filter.value||filter.value===r.group)&&clean([r.name,r.alias,r.blurb,r.detail,r.group].join(' ')).includes(clean(search.value)));
   list.replaceChildren(...visible.map(r=>r.button));
   list.scrollTop=0;
   find('#matches').textContent=visible.length?visible.length+' of '+rows.length+' entries':'No matching type. Try another word.';
   portrait.style.visibility=visible.length?'visible':'hidden';
   portrait.inert=!visible.length;
   if(visible.length) preview(visible[0]);
 }
 search.oninput=filter.onchange=refresh;
 list.onkeydown=e=>{
   if(!['ArrowUp','ArrowDown'].includes(e.key)) return;
   e.preventDefault();
   const n=list.children.length;
   list.children[([...list.children].indexOf(e.target)+(e.key==='ArrowDown'?1:-1)+n)%n].focus();
 };
 document.querySelectorAll('[data-cast]').forEach(b=>b.onclick=()=>{
   search.value='';filter.value=b.dataset.cast||''; refresh();dialog.showModal();
 });
 find('#close').onclick=()=>dialog.close();
 dialog.onclick=e=>{
   const r=dialog.getBoundingClientRect();
   if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
 };
 refresh();
})();
