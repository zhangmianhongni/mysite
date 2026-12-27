// 阅读理解 8 篇 × 4 题 + 阅读填空（五选五）4 篇 × 5 空，逐题定位原句与推理依据
(function(){
var Q=function(n,type,stem,opts,a,why,clue,other){return {n:n,type:type,stem:stem,opts:opts,a:a,why:why,clue:clue,other:other};};
var P=function(id,title,level,words,kind,text,qs,opts,ans,whys,clues,others){return {id:id,title:title,level:level,words:words,kind:kind,text:text,qs:qs,opts:opts,ans:ans,whys:whys,clues:clues,others:others};};
var passages=[
P('r1','A School Garden That Feeds Many','★★ 中档 · 说明文 · 校园生活',196,'reading',[
 'At Green Hill Middle School, the corner behind the dining hall used to be a pile of empty boxes. Two years ago, science teacher Ms Lin asked her class to turn it into a garden. Today, it grows tomatoes, beans, lettuce and herbs.',
 'Every class takes turns to look after the garden. Students check the soil, water the plants and record how fast they grow in a notebook. In maths lessons, they use the records to make charts; in biology, they study how sunlight affects leaves.',
 'The vegetables are not sold. They are picked once a week and taken to the school kitchen, where cooks add them to lunch. Last term, the garden supplied over 120 kilograms of vegetables. Any extra produce is packed and sent to a community centre nearby.',
 '"I used to think food just came from supermarkets," said Grade Eight student Chen Yu. "Now I know how much work and time it takes. I also understand why we should not waste food."',
 'Ms Lin says the garden teaches more than planting. "When a plant does not grow well, students do not blame one person. They discuss the water, the soil and the weather together. That is real teamwork."'
],[
 Q(1,'细节理解','What did the corner behind the dining hall used to be?',['A vegetable garden','A pile of empty boxes','A community centre','A science lab'],1,'过去那里是一堆空箱子，两年后才改造成菜园。','定位第一段首句：the corner behind the dining hall used to be a pile of empty boxes。','A 是现在的状态；C 是蔬菜多余时送去的地方；D 文中未提。'),
 Q(2,'细节理解','How do students use the records from the garden?',['To sell vegetables online','To make charts in maths and study leaves in biology','To pay for new tools','To choose their lunch menus'],1,'记录既用于数学课做图表，也用于生物课研究阳光对叶片的影响。','定位第二段：In maths lessons, they use the records to make charts; in biology, they study how sunlight affects leaves.','A 与 The vegetables are not sold 矛盾；C / D 文中无依据。'),
 Q(3,'推理判断','What can we infer about Chen Yu?',['He used to waste food and now values it more','He wants to become a cook','He dislikes working in the garden','He grows vegetables at home'],0,'他说「以前以为食物来自超市，现在知道要花多少工夫，也懂了不该浪费」，可推断他更珍惜食物。','依据第四段直接引语：I also understand why we should not waste food.','B / D 无依据；C 与他在菜园的积极体验相反。'),
 Q(4,'主旨大意','What is the best title for the passage?',['A Garden That Teaches More Than Planting','How to Cook School Lunches','A New Supermarket Near School','The History of Green Hill School'],0,'全文围绕菜园带来的种植、学科融合、珍惜粮食与团队合作展开，首段与末段呼应。','末段点题：the garden teaches more than planting；全文均围绕 garden。','B 只涉及厨房一小句；C / D 与主题无关。')
 ]),
P('r2','The Boy Who Fixed the Bridge','★★ 中档 · 记叙文 · 观察与行动',192,'reading',[
 'Heavy rain had washed away the small wooden bridge over the stream near Xiao Jun\'s village. For three days, children had to walk two kilometres around to reach school. The adults were busy repairing the main road and had not found time for the small bridge.',
 'On the fourth morning, Xiao Jun took his grandfather\'s tool kit and went to the stream with his cousin. They first looked carefully at the broken pieces. "The two banks are not far apart," Xiao Jun said. "We only need a strong plank and two supports."',
 'They carried an old plank from Grandpa\'s shed, cut two posts and worked until noon. Their hands were sore, and the plank was heavier than they had expected. When they finished, they tested the little bridge by walking across it slowly three times.',
 'That afternoon, the village head came and checked their work. "It is safe," he said, smiling. "You two did what the whole village needed." The next day, the adults added rails and painted the bridge.',
 'Xiao Jun did not do it for praise. He simply remembered how tired his little sister had been on the long walk to school. "When you see a problem," he told his cousin, "you can either wait for someone else or start with what you have."'
],[
 Q(1,'细节理解','Why did the children walk two kilometres around?',['The main road was closed','The small wooden bridge had been washed away','It was raining too hard to go to school','They wanted to visit the village head'],1,'暴雨冲走了小木桥，孩子们得绕远路上学。','定位第一段首句：Heavy rain had washed away the small wooden bridge。','A 是 adults 在修 main road，非封路；C 与到校冲突；D 无依据。'),
 Q(2,'细节理解','What did the boys do BEFORE carrying the plank?',['They painted the bridge','They tested the bridge','They examined the broken pieces and the two banks','They asked the village head for money'],2,'先仔细观察断桥和两岸距离，才决定用木板和支柱。','定位第二段：They first looked carefully at the broken pieces… "The two banks are not far apart."','A 是 adults 后来做的；B 是完工后做的；D 文中未提。'),
 Q(3,'词义猜测','What does the word "sore" most likely mean in Paragraph 3?',['Painful from hard work','Very excited','Covered in snow','Completely broken'],0,'搬重木板、干活到中午，手因劳累而「酸痛」；与 heavier than they had expected 呼应。','上下文：carried an old plank… worked until noon. Their hands were sore.',' excited / snow 与劳动场景不符；broken 描述手不合逻辑。'),
 Q(4,'推理判断','Which word best describes Xiao Jun?',['Lazy but clever','Observant and responsible','Shy and quiet','Careless but brave'],1,'他先观察再动手、为妹妹和同学解决绕路问题，体现善于观察、有责任感。','综合第二段观察、第三段动手、末段「不图表扬只为妹妹」的行为。','A 与主动修桥矛盾；C 文中无依据；D 与 carefully / tested 相反。')
 ]),
P('r3','Why Do We Dream?','★★ 中档 · 说明文 · 科普',190,'reading',[
 'Everyone dreams, yet scientists still do not have one complete answer to why we dream. Researchers know that dreaming happens mainly during a stage of sleep called REM, when the brain is very active but most muscles cannot move. This is probably why we do not act out our dreams.',
 'One theory says dreams help us deal with emotions. During a difficult week, a student may dream about being late for an exam or losing a friend. In this view, the brain uses dreams to sort out feelings safely while the body rests.',
 'Another theory connects dreams with memory. While we sleep, the brain replays useful experiences and stores them, letting go of unimportant details. Some experiments show that people who sleep well after learning a new skill remember it better.',
 'A third idea is that dreams are simply random signals from the brain, and the mind tries to turn them into a story afterwards. Supporters point out that dreams often mix people and places we know in strange ways.',
 'Whatever the true answer is, dreaming is a normal, healthy part of sleep. If you rarely remember your dreams, do not worry — most people forget them within minutes of waking up.'
],[
 Q(1,'细节理解','During which stage of sleep do people mainly dream?',['Deep sleep without brain activity','REM sleep','Only the first minute of sleep','When muscles move freely'],1,'主要发生在 REM 睡眠阶段，此时大脑活跃但肌肉不能动。','定位第一段：dreaming happens mainly during a stage of sleep called REM。','A / C 与原文不符；D 与 most muscles cannot move 相反。'),
 Q(2,'细节理解','According to the memory theory, what does the brain do during sleep?',['Creates new problems','Replays useful experiences and stores them','Stops all brain activity','Turns off emotions completely'],1,'记忆理论认为大脑重放有用经历并储存，舍弃不重要细节。','定位第三段：the brain replays useful experiences and stores them。','A / C / D 均与第三段表述不符。'),
 Q(3,'词义猜测','What does "random" most likely mean in Paragraph 4?',['Carefully planned','Without a clear pattern or order','Very frightening','Repeated every night'],1,'后文「大脑把信号编成故事、梦境把熟悉的人地胡乱混在一起」说明信号是「随机的、无规律的」。','上下文：the mind tries to turn them into a story afterwards; dreams often mix people and places in strange ways。','planned 与 strange ways 相反；frightening / repeated 无依据。'),
 Q(4,'推理判断','What is the writer\'s attitude towards forgetting dreams?',['Worried','Reassuring','Curious','Critical'],1,'末段说「别担心，大多数人醒来几分钟就忘了」，是在安抚读者。','定位末段：If you rarely remember your dreams, do not worry — most people forget them…','Worried 与 do not worry 相反；Curious / Critical 不合安抚语气。')
 ]),
P('r4','A Library Without Walls','★ 基础 · 应用文 · 社区服务',180,'reading',[
 'In a small town near the sea, there is a bus that carries books instead of passengers. Every Wednesday, the "Book Bus" stops at six villages. People can borrow up to three books for free, read them at home and return them the next week.',
 'The bus has three shelves, two small reading seats and a wooden desk. Mrs Baker, the librarian, keeps a list of what each village likes. Children in Hill Village love animal stories, while older readers in Port Village prefer history and gardening.',
 'Last year, the town council wanted to cut the bus service to save money. Many residents wrote letters and attended a public meeting. A retired teacher said, "For some families, this bus is the only way to get a new book. It is not a luxury; it is a lifeline."',
 'In the end, the council kept the service and added a small solar panel on the roof so the bus uses less fuel. Volunteers also help collect books that people no longer need.',
 'Now the Book Bus visits six villages every week, and a seventh village has asked to join. "Books should travel to people," Mrs Baker says, "not wait for people to travel to them."'
],[
 Q(1,'细节理解','How often does the Book Bus visit the villages?',['Every day','Every Wednesday','Once a month','Twice a year'],1,'每周三停靠六个村庄。','定位第一段：Every Wednesday, the "Book Bus" stops at six villages.','Every day / Once a month / Twice a year 均与 Every Wednesday 不符。'),
 Q(2,'细节理解','How many books can each person borrow at a time?',['One','Two','Three','Six'],2,'每人最多免费借三本，下周归还。','定位第一段：borrow up to three books for free。','One / Two 数量错；Six 是停靠村庄数。'),
 Q(3,'推理判断','Why did the retired teacher call the bus "a lifeline"?',['Because it carries medicine','Because it is the only way some families can get new books','Because it replaces the school','Because it sells books cheaply'],1,'她说「对一些家庭来说，这是拿到新书的唯一途径」，故称「生命线」，强调不可或缺。','定位第三段：For some families, this bus is the only way to get a new book.','A / C 无依据；D 与 for free 矛盾。'),
 Q(4,'细节理解','What did the council add to the bus later?',['More seats','A solar panel','Three new shelves','A second driver'],1,'议会保留服务并加装太阳能板以减少燃料使用。','定位第四段：added a small solar panel on the roof。','seats / shelves 是原有配置；driver 未提。')
 ]),
P('r5','The Power of Saying "Thank You"','★★ 中档 · 议论文 · 人际交往',188,'reading',[
 'A simple "thank you" can change the way people feel about their day. Psychologists have found that expressing gratitude benefits both the giver and the receiver. When we thank someone, we notice what they have done for us instead of focusing only on what we lack.',
 'In one study, workers who wrote down three things they were thankful for each evening reported better sleep and less stress after two weeks. Another study showed that customers who received a sincere thank-you note from a shop were more likely to return.',
 'Saying thanks does not have to be grand. It can be as short as "Thanks for explaining that problem" or "I appreciate your help with the bags." What matters is being specific and sincere. A vague "thanks" thrown over your shoulder while rushing past may not carry the same warmth.',
 'Some people feel awkward saying thank you in person, especially to family members. A handwritten note or a short message works just as well. The point is to make the other person feel seen.',
 'Try it today: think of one person who helped you this week and tell them exactly what you appreciated. It takes less than a minute, and its effect often lasts much longer.'
],[
 Q(1,'细节理解','What did workers in the first study do?',['Wrote down three things they were thankful for each evening','Received thank-you notes from customers','Slept less than usual','Thanked their managers in public'],0,'第一项研究让参与者每晚写下三件感恩的事。','定位第二段：workers who wrote down three things they were thankful for each evening。','B 是第二项研究；C / D 无依据。'),
 Q(2,'词义猜测','What does "specific" most likely mean in Paragraph 3?',['Very loud','Detailed and exact','Short and cold','Written by hand'],1,'与后文举例「谢谢你解释那道题」及 vague「笼统的」对照，specific 指「具体、明确」。','上下文：What matters is being specific and sincere. A vague "thanks" ... may not carry the same warmth.','loud / cold 不合；by hand 是下段另一种方式。'),
 Q(3,'推理判断','Why does the writer suggest telling the person "exactly what you appreciated"?',['Because vague thanks may feel less sincere','Because family members dislike short notes','Because long letters are required','Because people forget names quickly'],0,'具体说明让感谢更真诚、更有温度，与第三段 vague 的对比一致。','定位第三段末句：A vague "thanks"… may not carry the same warmth.','B / C / D 均与原文不符。'),
 Q(4,'主旨大意','What is the main message of the passage?',['Expressing specific gratitude is simple but powerful','Shopping notes bring more customers','Sleep depends only on exercise','Family members rarely help each other'],0,'全文围绕「真诚具体的感谢对双方都有益」展开，首段提出、末段号召。','首段 A simple "thank you" can change…；末段 Try it today。','B 仅是研究例证之一；C / D 与主题无关。')
 ]),
P('r6','How Ants Find Food','★ 基础 · 说明文 · 自然科普',178,'reading',[
 'If you have ever watched a line of ants carrying bread crumbs, you may have wondered how they know where to go. Ants do not have maps, and most of them cannot see very well. Instead, they leave chemical trails for one another.',
 'When a scout ant finds food, it returns to the nest while leaving a special scent on the ground. Other ants follow this scent to the food. The more ants travel the same path, the stronger the trail becomes, so even more ants join the line.',
 'Once the food is gone, no new ants reinforce the trail. The scent slowly fades, and the line disappears. This system is surprisingly efficient: the colony sends workers to the richest food source without a leader giving orders.',
 'Scientists have used this idea to improve computer programmes. In "ant colony optimisation", virtual ants search for the shortest route between two points by leaving digital trails. It helps delivery companies plan faster paths and helps robots explore unknown rooms.',
 'Next time you see ants marching across the floor, remember that you are watching a tiny, clever communication network at work.'
],[
 Q(1,'细节理解','How do ants guide one another to food?',['By calling loudly','By leaving a chemical scent trail','By drawing maps on the ground','By following the shadows'],1,'侦察蚁回巢途中留下特殊气味（化学轨迹），其他蚂蚁循迹而行。','定位第二段：it returns to the nest while leaving a special scent on the ground.','A / C / D 文中均无依据。'),
 Q(2,'细节理解','What happens to the trail after the food is gone?',['It becomes stronger','No new ants reinforce it and it fades','It turns into a new nest','The ants eat the scent'],1,'食物没了就没有新蚂蚁强化气味，气味慢慢消散，队伍消失。','定位第三段：no new ants reinforce the trail. The scent slowly fades。','A 与 fades 相反；C / D 无依据。'),
 Q(3,'词义猜测','What does "colony" mean in Paragraph 3?',['A single ant','A group of ants living together','A type of food','A computer programme'],1,'the colony 指「蚁群」，与 sends workers 和 without a leader 呼应。','上下文：the colony sends workers to the richest food source。','single ant 与 sends workers 矛盾；food / programme 不合。'),
 Q(4,'推理判断','Why do scientists study ant trails?',['To learn how to cook better','To improve route-planning programmes and robots','To keep ants out of kitchens','To make ants larger'],1,'第四段说明蚂蚁算法被用于改进送货路线规划与机器人探索。','定位第四段：helps delivery companies plan faster paths and helps robots explore。','A / C / D 与第四段应用无关。')
 ]),
P('r7','A Mistake That Became an Invention','★★ 中档 · 记叙文 · 创新',190,'reading',[
 'In 1943, a Swiss engineer named George de Mestral went for a walk in the woods with his dog. When he got home, he found small burrs stuck to his coat and to the dog\'s fur. Most people would simply pull them off and forget about it. De Mestral, however, looked closely.',
 'Under a microscope, he saw that each burr was covered with tiny hooks. The hooks caught easily on loops of cloth or fur. "If I can copy this," he thought, "I could make a fastener that opens and closes again and again without buttons or zips."',
 'It took him almost eight years to work out how to make both the hooks and the loops in a strong, light material. He called his invention "Velcro", combining the French words for velvet and crochet. At first, clothing makers were not interested; the strips looked rough and unfashionable.',
 'Then the space programme placed an order. Astronauts needed fasteners they could open with gloves in zero gravity. Velcro worked perfectly inside spacecraft, and later it found its way into shoes, bags, hospitals and cars.',
 'De Mestral never patented the idea in every country, and he once said he was less interested in money than in the lesson of nature: "Nature has already solved many problems. We only need to look carefully."'
],[
 Q(1,'细节理解','What gave George de Mestral the idea?',['A speech by an astronaut','Burrs sticking to his coat and his dog\'s fur','A new kind of zip','A picture of velvet'],1,'散步后外套和狗毛上粘满牛蒡子，他放大观察后产生灵感。','定位第一段：found small burrs stuck to his coat and to the dog\'s fur。','A / C / D 与灵感来源不符。'),
 Q(2,'细节理解','What did he see under the microscope?',['Tiny hooks on each burr','Small buttons','A new kind of glue','Metal zips'],0,'每个牛蒡子表面布满微小倒钩，能勾住布料或毛发的环。','定位第二段：each burr was covered with tiny hooks。','B / C / D 均与显微观察结果不符。'),
 Q(3,'推理判断','Why did the space programme use Velcro?',['It was cheaper than all other fasteners','Astronauts could open it with gloves in zero gravity','It looked fashionable in photographs','It was made of metal'],1,'宇航员戴手套、失重环境下需要易开合的固定件，魔术贴正好满足。','定位第四段：Astronauts needed fasteners they could open with gloves in zero gravity.','A / C / D 无依据或与材料特点不符。'),
 Q(4,'主旨大意','What lesson does the passage mainly teach?',['Nature can inspire useful inventions if we observe carefully','Walking dogs is good for health','Space travel is expensive','Clothing makers never accept new ideas'],0,'全文讲从牛蒡子倒钩到魔术贴的发明，末段点题「自然已解决许多问题，只需仔细观察」。','末段引语：Nature has already solved many problems. We only need to look carefully.','B / C 偏离主题；D 与后文魔术贴进入服装等领域矛盾。')
 ]),
P('r8','Should Schools Start Later?','★★★ 提升 · 议论文 · 观点辨析',196,'reading',[
 'Teenagers need about eight to ten hours of sleep each night, but many schools begin classes before 8 a.m. Because of early start times, some students arrive tired and struggle to focus in their first lessons. In recent years, several countries have tried starting school later, and the results have been interesting.',
 'Supporters of later starts point to research on body clocks. During adolescence, the brain naturally releases sleep hormones later in the evening, so teenagers find it hard to fall asleep early. When school starts at 9 a.m. instead of 7:30 a.m., students get more sleep, and some report fewer morning headaches and better exam results.',
 'However, changing the timetable is not simple. If school ends later, students may miss after-school sports or have less time for homework and family dinner. Working parents may also find it harder to drop children off before their own jobs begin. Bus schedules and after-school clubs would all need to change.',
 'Some schools have chosen a middle path: keeping the official start time but allowing a quiet reading or breakfast period before the first lesson, so students can wake up gradually. Others have moved only one or two lessons to the afternoon.',
 'The debate shows that good school policy must balance health, learning and family life. There may be no single answer for every town, but listening to students\' sleep needs is surely a good place to start.'
],[
 Q(1,'细节理解','What happens to teenagers\' body clocks during adolescence?',['They release sleep hormones earlier','They release sleep hormones later in the evening','They stop needing sleep','They work the same way as young children\'s'],1,'青春期大脑更晚分泌睡眠激素，因此难以早睡。','定位第二段：the brain naturally releases sleep hormones later in the evening。','A / C / D 与原文相反或无依据。'),
 Q(2,'推理判断','Which of the following is a possible problem with later school starts?',['Students will sleep too much at night','Working parents may struggle with drop-off times','Schools will have no homework','Teenagers will stop playing sports entirely'],1,'第三段指出家长上班前送孩子更困难；部分学生也可能错过课后活动。','定位第三段：Working parents may also find it harder to drop children off before their own jobs begin.','A / C 无依据；D 太绝对（原文为 may miss after-school sports）。'),
 Q(3,'词义猜测','What does "balance" mean in the last paragraph?',['To give equal attention to several needs','To measure weight carefully','To choose only one side','To ignore family life'],0,'末段说好的政策须在健康、学习与家庭生活之间「兼顾、平衡」。','上下文：must balance health, learning and family life；前两段分别列利弊。','B 是字面义误导；C / D 与「兼顾」相反。'),
 Q(4,'主旨大意','Which best describes the writer\'s opinion?',['Schools must start at 9 a.m. everywhere','Later starts have benefits but also practical challenges, so needs should be balanced','Early starts are always better','Student sleep is not a real issue'],1,'作者客观呈现利弊，并主张兼顾学生睡眠、学习与家庭，不给出一刀切结论。','第三段 However 引出挑战，末段 balance ... no single answer for every town。','A / C / D 均过于绝对或与作者中立态度不符。')
 ]),
// 阅读填空（五选五）4 篇，每篇 5 空，opts 为 5 个候选项 shared:true
P('f1','How to Make a Study Plan','★ 基础 · 阅读填空 · 学习方法',172,'five',[
 'Making a study plan is easy to start but hard to keep. The key is to make it small enough to follow every day. __1__',
 'First, list all the tasks you need to finish, such as homework, revision and reading. __2__ Big jobs feel less frightening when you break them into steps like "read two pages" or "do five exercises".',
 'Next, put the most important task in your best learning time. __3__ Leave easier tasks, such as copying notes, for when you feel tired.',
 'Then, decide on short breaks. __4__ A five-minute break every twenty-five minutes can actually help you focus better than studying for hours without stopping.',
 'Finally, check your plan at the end of the week. __5__ If a plan keeps failing, change it rather than blaming yourself.'
],
null,
 ['If you are fresh in the morning, do the hardest subject then.','Do not try to plan every minute of the day at first.','Ask yourself what worked and what did not.','Remember to include rest, not just work.','Then divide each big task into small, clear steps.'],
 [1,4,0,3,2],
 ['先总起「不要一开始就把每分钟排满」，呼应 The key is to make it small enough to follow every day。','前句 list all the tasks，接下来应是「把大任务拆成小步骤」，与后文 Big jobs feel less frightening 直接衔接。','本段讲把最重要的任务放在最佳学习时间，选项「早晨头脑清醒时做最难科目」正是举例。','前句 decide on short breaks，后句讲 5 分钟休息的好处，中间应填「计划里也要包含休息」。','末段讲周末复盘，选项「问自己哪些有效、哪些无效」与后文 If a plan keeps failing, change it 呼应。'],
 ['对应空后 First / Next / Then / Finally 的分步结构，此句为总起建议。','对应 break big tasks into steps / "read two pages" 等具体拆解。','对应 your best learning time 与 Leave easier tasks 的对照。','对应 five-minute break 与 without stopping 的对照。','对应 check your plan at the end of the week 与 change it。'],
 ['其余四项均为具体步骤，放在总起处会打乱 First/Next/Then/Finally 的顺序。','其余选项与「先列任务」后的「拆分」动作不符。','其余选项讲的是拆任务、休息或复盘，不对应「最佳学习时间」。','其余选项不涉及休息安排，与 five-minute break 脱节。','其余选项分别对应计划其他步骤，不能总结周末复盘变化。'],
),
P('f2','A Short Guide to Keeping a Diary','★ 基础 · 阅读填空 · 写作习惯',168,'five',[
 'A diary does not have to be a long list of everything you did. __1__ Even three sentences a day can help you understand your own feelings and remember small moments.',
 'Choose a regular time. __2__ Some students prefer writing before bed, while others like a quiet ten minutes after lunch. The best time is the one you can keep most days.',
 'Do not worry about grammar or spelling. __3__ If you stop to check every word, you may lose the thought you wanted to record. You can correct it later if you really want to.',
 '__4__ You can write about a conversation, a mistake you made, a book you read, or simply the weather and how it made you feel. There is no "boring" topic in a diary.',
 'Read your old entries from time to time. __5__ You will be surprised to see how much you have changed and how many small happy moments you had forgotten.'
],
null,
 ['Pick a subject that feels easy that day.','It is a private place to be honest with yourself.','What matters is consistency, not length.','This is your own notebook, not an exam paper.','Try to write at the same moment each day.'],
 [2,4,3,0,1],
 ['前句「日记不必长篇罗列」，接「重要的是坚持而不是长度」，与 Even three sentences a day 呼应。','本段主题 Choose a regular time，选项「尽量每天同一时间写」正是主题句。','前句 Do not worry about grammar，选项「这是自己的本子，不是考卷」解释原因，与后文别停下来查词衔接。','本段列举 conversations / mistakes / books / weather，故段首应填「选一个当天好写的主题」。','本段讲翻看旧日记，选项「这是诚实面对自己的私人空间」总结日记价值，并与后文看到自己的变化呼应。'],
 ['呼应 Choose a regular time 与 Some students prefer...','呼应 It is a private place to be honest with yourself 与 Even three sentences a day。','呼应 Do not worry about grammar or spelling 与 not an exam paper。','呼应 You can write about a conversation... 的举例。','呼应 Read your old entries 与 private / honest。'],
 ['其余选项分别讲时间、语法、选题、回顾，不概括「不必写长」。','其余选项不涉及「固定时间」，与 Some students prefer... 不衔接。','其余选项与「别担心语法」无关，不能解释 not an exam paper。','其余选项分别讲时长、语法、专注与复盘，不统领举例清单。','其余选项均不对应「翻看旧日记、看到变化」。'],
),
P('f3','How to Be a Better Listener','★★ 中档 · 阅读填空 · 人际交往',174,'five',[
 'Most people like talking more than listening, yet good listening is one of the most valuable skills we can learn. __1__ When someone feels truly heard, they are more willing to share and trust you.',
 'First, give your full attention. __2__ If you keep checking your phone or looking around, the speaker will soon feel unimportant. Put your phone face down and face the person.',
 'Second, do not interrupt to give advice too quickly. __3__ Often people just want to finish their story before they hear suggestions. A simple "That sounds difficult" can mean more than a quick solution.',
 '__4__ Nodding, saying "Mm" and keeping eye contact show that you are following. These small signs encourage the speaker to continue without feeling judged.',
 'Finally, summarise what you heard before you reply. __5__ For example, "So you were upset because the meeting was moved, right?" This makes the speaker feel understood and avoids misunderstanding.'
],
null,
 ['Show that you are listening with small reactions.','It builds trust and makes conversations calmer.','Wait until the speaker has finished.','Turn off distractions before the conversation starts.','Repeat the main point in your own words.'],
 [1,3,2,0,4],
 ['首段总述倾听的价值，选项「建立信任、让交谈更平和」与后文 feel truly heard / share and trust you 呼应。','本段讲 give your full attention，选项「交谈前排除干扰」为总起，与后文不看手机呼应。','本段主题「别急着打断给建议」，选项「等对方说完」直接对应。','本段列举点头、应声、眼神交流，选项「用细小反应表示在听」概括段意。','本段主题 summarise what you heard，选项「用自己的话复述要点」与示例 So you were upset... 对应。'],
 ['对应首段 good listening is one of the most valuable skills 与 When someone feels truly heard。','对应 First / give your full attention 与 Put your phone face down。','对应 Second / do not interrupt to give advice too quickly 与 finish their story。','对应 Nodding / "Mm" / eye contact 的具体例子。','对应 summarise 与 For example 的复述示范。'],
 ['其余选项分别对应专注、不打断、小反应与复述，不能总起全文。','其余选项不涉及「排除干扰」，与 phone / looking around 不衔接。','其余选项与「等对方说完」无关，不能接 Often people just want to finish their story。','其余选项分别对应专注、不打断和复述，不能概括点头、应声等小动作。','其余选项不对应「用自己的话复述要点」与 So you were upset... 的示范。'],
),
P('f4','Why Cities Plant More Trees','★★ 中档 · 阅读填空 · 环保',176,'five',[
 'Many cities are planting more trees along streets and in small parks. __1__ They are a cheap, natural way to make urban life healthier and more pleasant.',
 'Trees clean the air. Their leaves take in carbon dioxide and hold dust from traffic. __2__ In summer, a row of trees can also lower the temperature of a street by several degrees, reducing the need for air conditioning.',
 '__3__ Birds build nests in the branches, and insects live among the leaves. Even in the centre of a busy city, a small grove can become a tiny home for wildlife.',
 'Trees also help after heavy rain. Their roots hold the soil and take in water, so fewer streets are flooded. __4__ This is why planners now include trees in new road designs.',
 'Of course, trees need care. __5__ Young trees must be watered in dry months, and damaged branches should be trimmed safely. A city that plants trees without looking after them will waste both money and effort.'
],
null,
 ['Trees provide homes for animals.','They also make cities cooler.','The benefits do not stop there.','A tree is not just decoration.','Planting is only the first step.'],
 [3,1,0,2,4],
 ['首段引出城市多种树，选项「树不只是装饰」总起点题，与后文 cheaper/natural way 呼应。','前句讲净化空气，后句讲夏天降温，选项「还能让城市更凉爽」承上启下。','本段讲鸟类筑巢、昆虫栖息，选项「为动物提供家园」概括段意。','前句讲雨水与根系，后句讲规划者把树纳入道路设计，选项「好处不止这些」过渡到更广的规划价值。','本段讲树木需要养护，选项「种下只是第一步」直接统领浇水、修剪。'],
 ['对应首段 planting more trees 与 cheap, natural way to make urban life healthier。','对应 Trees clean the air → also make cities cooler 的递进。','对应 Birds / insects 的例子。','对应 after heavy rain / roots hold the soil 与 new road designs。','对应 Young trees must be watered 的养护内容。'],
 ['其余选项分别讲降温、栖息、防涝与养护，不总起「多种树的好处」。','其余选项与「夏天降温」无关，不能接 In summer, a row of trees…','其余选项不涉及动物栖息，与 Birds / insects 举例不符。','其余选项与「雨水、根系、道路设计」衔接不当。','其余选项不涉及浇水、修剪等养护动作，与 Young trees must be watered 不符。']
),
];
window.ENG_READING={passages:passages};
})();
