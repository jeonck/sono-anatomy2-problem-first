window.UNITS = window.UNITS || [];
window.UNITS.push(
/* ---------------- 6 ---------------- */
{
id:'u06', no:6, title:'혈관의 구조와 큰 길', en:'Blood Vessels & Major Routes', topic:'Blood vessels',
problem:{
 title:'배 한가운데 두 개의 둥근 관: 대동맥일까, 대정맥일까?',
 scene:`<p>복부 초음파. 명치 아래에 프로브를 가로로 대자 척추 바로 앞에 <b>둥근 관 두 개</b>가 나란히 보입니다. 하나는 벽이 두껍고 박동에 맞춰 뛰며 동그랗고, 다른 하나는 벽이 얇고 납작한 타원형입니다. 프로브로 살짝 누르니 납작한 쪽이 더 납작해집니다.</p><p>선배: "어느 게 aorta고 어느 게 IVC야? 그리고 aorta 앞에서 처음 나오는 가지 두 개 이름 대 봐."</p>`,
 mission:'두 관 중 대동맥과 하대정맥을 구별하는 근거를 혈관벽의 구조와 압력으로 설명하라. 두 관이 환자의 좌우 어느 쪽에 있는지, 복부대동맥에서 앞으로 나오는 첫 두 가지와 옆으로 나오는 가지의 이름을 말하라.'
},
guess:'힌트: 동맥과 정맥의 벽은 같은 세 겹이지만 두께가 다르다. 대동맥은 몸의 정중선에서 약간 어느 쪽에 있을까? 간은 몸의 어느 쪽에 있을까?',
tools:[
 ['혈관벽의 세 층 (tunics of vessel wall)','intima, media, externa의 차이.'],
 ['동맥·모세혈관·정맥 (arteries, capillaries, veins)','압력과 구조, 정맥 판막.'],
 ['대동맥과 그 가지 (aorta & branches)','복부 초음파의 이정표.'],
 ['정맥의 큰 길 (major veins)','IVC, 간정맥, 다리 정맥.']
],
steps:[
 {q:'혈관벽을 단면으로 자르면 몇 겹일까? 동맥과 정맥에서 어느 층의 두께가 가장 다를까?',
  hint:'안쪽 매끈한 막, 가운데 근육, 바깥 결합조직.',
  title:'혈관벽의 세 층',
  body:`<ul><li><b>Tunica intima</b>: 가장 안쪽, 매끈한 내피(<b>endothelium</b>, 단층편평상피). 혈액과 닿는 면.</li>
<li><b>Tunica media</b>: 평활근과 탄력섬유. 혈관 지름을 바꾼다(<b>vasoconstriction / vasodilation</b>). 자율신경(주로 교감신경)이 조절. <b>동맥에서 가장 두꺼운 층</b>.</li>
<li><b>Tunica externa (adventitia)</b>: 콜라겐 결합조직. 혈관을 주변에 고정. <b>정맥에서 가장 두꺼운 층</b>. 굵은 혈관은 벽 자체에 혈관(vasa vasorum)이 있다.</li></ul>`},
 {q:'동맥은 눌러도 잘 안 납작해지고 정맥은 잘 납작해진다. 왜일까? 다리 정맥의 피는 중력을 거슬러 어떻게 심장으로 올라갈까?',
  hint:'압력과 벽의 근육. 그리고 한쪽으로만 열리는 문.',
  title:'동맥·모세혈관·정맥',
  body:`<div class="tbl"><table><tr><th></th><th>동맥 (artery)</th><th>모세혈관 (capillary)</th><th>정맥 (vein)</th></tr>
<tr><td>방향</td><td>심장에서 나감</td><td>동맥과 정맥 사이</td><td>심장으로 돌아옴</td></tr>
<tr><td>압력</td><td>높음, 박동</td><td>낮음</td><td>매우 낮음</td></tr>
<tr><td>벽</td><td>두꺼운 media, 단면이 둥글게 유지</td><td>내피 한 층(+기저막)</td><td>얇은 벽, 넓은 내강, 쉽게 납작</td></tr>
<tr><td>특징</td><td>탄력동맥(대동맥) → 근육동맥 → 세동맥(arteriole: 저항 조절)</td><td>물질 교환이 일어나는 유일한 곳(7단원)</td><td>세정맥(venule) → 정맥. <b>판막(venous valves)</b>, 혈액의 대부분(약 60%)을 담는 저장소</td></tr></table></div>
<p>정맥혈이 돌아오게 돕는 것: <b>venous valves</b>(역류 방지), <b>skeletal muscle pump</b>(종아리 근육이 수축하며 정맥을 짠다), <b>respiratory pump</b>(들숨 때 흉강 압력이 내려가고 복강 압력이 올라가 피를 가슴 쪽으로 끈다). 판막이 망가지면 피가 고여 정맥이 늘어난다(varicose veins).</p>`},
 {q:'대동맥은 심장에서 나와 어떤 길로 배까지 내려올까? 배에서 앞으로, 옆으로 나오는 가지는 무엇일까?',
  hint:'지팡이 모양으로 올라갔다가 척추 앞으로 내려온다. 앞 가지는 소화관, 옆 가지는 신장.',
  title:'대동맥과 그 가지',
  body:`<ul><li><b>Ascending aorta</b>(관상동맥) → <b>aortic arch</b>: brachiocephalic trunk(→ right common carotid, right subclavian), <b>left common carotid</b>, <b>left subclavian</b> → <b>descending (thoracic) aorta</b> → 횡격막의 aortic hiatus를 지나 <b>abdominal aorta</b>.</li>
<li>복부대동맥은 척추 앞, 정중선에서 약간 <b>왼쪽</b>을 내려간다.</li>
<li>앞 가지(소화관으로): <b>celiac trunk</b>(가장 먼저, 곧 세 갈래: common hepatic, splenic, left gastric) → 그 아래 <b>superior mesenteric artery (SMA)</b> → 더 아래 <b>inferior mesenteric artery</b>.</li>
<li>옆 가지: <b>renal arteries</b>(SMA 조금 아래), 생식샘동맥(gonadal) 등.</li>
<li>배꼽 높이 근처(대략 L4)에서 <b>common iliac arteries</b> 두 갈래로 나뉜다 → internal(골반) / external(다리, 서혜인대를 지나 femoral artery).</li>
<li>목: <b>common carotid</b> → internal carotid(뇌) / external carotid(얼굴, 목).</li></ul>`},
 {q:'하대정맥은 어디로 피를 모아 어디로 들어갈까? 간에서 나오는 정맥은 어디에 합쳐질까?',
  hint:'IVC는 대동맥 오른쪽에서 올라가 간 뒤를 지나 RA로 들어간다.',
  title:'정맥의 큰 길',
  body:`<ul><li><b>Inferior vena cava (IVC)</b>: 다리와 배·골반의 피를 모아 척추 앞, 정중선 <b>오른쪽</b>으로 올라가 간 뒤쪽 홈을 지나 횡격막을 뚫고 <b>RA</b>로.</li>
<li>합류: <b>common iliac veins</b>, <b>renal veins</b>(왼신정맥은 대동맥 앞, SMA 뒤를 가로질러 IVC로 간다), 간 바로 아래에서 <b>hepatic veins</b>(보통 세 개: right, middle, left).</li>
<li>소화관과 비장의 피는 IVC로 바로 가지 않고 <b>hepatic portal vein</b>을 통해 먼저 간으로 간다(7단원).</li>
<li><b>Superior vena cava (SVC)</b>: 머리, 목, 팔의 피(internal jugular, subclavian → brachiocephalic veins).</li>
<li>다리: 깊은 정맥(deep veins: femoral, popliteal 등, 같은 이름의 동맥과 나란히) + 얕은 정맥(<b>great saphenous vein</b>: 다리 안쪽을 따라 올라가 femoral vein에 합류). 3단원의 DVT는 깊은 정맥에 생긴 혈전이다.</li></ul>`}
],
solve:`<ol>
<li><b>대동맥</b>: 두꺼운 tunica media 덕에 벽이 두껍고 단면이 둥글며, 심장 박동에 맞춰 뛰고, 압력이 높아 살짝 눌러서는 납작해지지 않는다.</li>
<li><b>하대정맥</b>: 벽이 얇고 압력이 낮아 타원형이며, 살짝 눌러도 납작해진다. 숨쉬기에 따라 굵기가 변하기도 한다(13단원).</li>
<li><b>좌우</b>: 대동맥은 정중선의 약간 왼쪽, IVC는 오른쪽(간 쪽). 가로 영상의 표시 관례(화면 왼쪽 = 환자 오른쪽)에서는 IVC가 화면 왼쪽, 대동맥이 화면 오른쪽에 보인다.</li>
<li><b>가지</b>: 앞으로 처음 나오는 것이 celiac trunk, 그 아래가 SMA. 옆으로 나오는 큰 가지가 renal arteries. 아래에서 common iliac arteries로 나뉜다.</li>
</ol>`,
sono:`<p>복부대동맥은 굵기를 재서 늘어나 있는지(aneurysm) 확인하는 대상입니다. 몇 cm부터 이상으로 보는지는 지침마다 다릅니다 (확인 필요). 세로 영상에서 대동맥 앞쪽으로 celiac trunk와 SMA가 나오는 모습은 복부의 대표적인 이정표입니다.</p>`,
quiz:[
 {q:'동맥에서 가장 두꺼운 층은?',o:['Tunica intima','Tunica media','Tunica externa','Endothelium'],a:1,e:'평활근과 탄력섬유가 높은 압력을 견디고 지름을 조절한다.'},
 {q:'정맥혈 귀환을 돕지 않는 것은?',o:['정맥 판막','골격근 펌프','호흡 펌프','동맥의 탄력 반동만으로 충분'],a:3,e:'정맥 압력은 매우 낮아 판막과 두 펌프의 도움이 필요하다.'},
 {q:'복부대동맥에서 앞쪽으로 가장 먼저 나오는 가지는?',o:['SMA','Celiac trunk','Renal artery','Inferior mesenteric artery'],a:1,e:'celiac trunk → 그 아래 SMA.'},
 {q:'IVC가 있는 쪽은?',o:['정중선 왼쪽','정중선 오른쪽','대동맥 앞','척추 뒤'],a:1,e:'IVC는 오른쪽, 대동맥은 약간 왼쪽.'},
 {q:'Great saphenous vein이 합류하는 정맥은?',o:['Popliteal vein','Femoral vein','Renal vein','Portal vein'],a:1,e:'다리 안쪽 얕은 정맥이 서혜부 근처에서 femoral vein으로 들어간다.'}
],
terms:[['내막 / 중막 / 외막','tunica intima / media / externa',''],['내피','endothelium',''],['혈관 수축 / 확장','vasoconstriction / vasodilation',''],['세동맥 / 세정맥','arteriole / venule',''],['정맥 판막','venous valve',''],['대동맥활','aortic arch',''],['복강동맥 / 상장간막동맥','celiac trunk / superior mesenteric artery',''],['신동맥 / 신정맥','renal artery / vein',''],['온엉덩동맥','common iliac artery',''],['하대정맥 / 간정맥','inferior vena cava / hepatic veins',''],['큰두렁정맥','great saphenous vein',''],['동맥류','aneurysm','']],
check:['복부대동맥류 기준 지름 (확인 필요)']
},

/* ---------------- 7 ---------------- */
{
id:'u07', no:7, title:'혈압, 혈류, 모세혈관 교환', en:'Blood Pressure, Flow & Capillary Exchange', topic:'Blood vessels',
problem:{
 title:'좁아진 목동맥에서 왜 피가 더 빨리 흐를까',
 scene:`<p>목동맥 Doppler 검사. 혈관이 좁아진 곳을 지나자 혈류 속도가 앞뒤보다 훨씬 빨라집니다. 같은 날 다른 환자는 간경변(cirrhosis)으로 배에 물(<b>ascites</b>)이 차 있고 비장이 커져 있습니다. 혈액검사에서 albumin도 낮습니다.</p><p>선배: "좁은 곳에서 왜 빨라지는지, 배에 물은 왜 차는지, 둘 다 같은 원리로 설명할 수 있어."</p>`,
 mission:'좁아진 혈관에서 속도가 빨라지는 이유를 설명하라. 그리고 간경변 환자에서 배에 물이 차는 이유를 ① 간문맥의 압력과 ② 혈액 속 albumin 두 가지로 모세혈관의 물 이동 원리를 써서 설명하라.'
},
guess:'힌트: 같은 양의 물이 좁은 호스 구멍을 지나면? 모세혈관에서 물을 밖으로 미는 힘과 안으로 당기는 힘은 무엇일까? 소화관의 피는 어디를 거쳐 심장으로 갈까?',
tools:[
 ['흐름, 압력, 저항 (flow, pressure, resistance)','혈압의 뜻과 저항을 만드는 요인.'],
 ['속도와 단면적 (velocity & cross-sectional area)','좁은 곳에서 빨라지는 이유.'],
 ['혈압 조절 (regulation of blood pressure)','짧게는 신경, 길게는 신장과 호르몬.'],
 ['모세혈관 교환과 간문맥 (capillary exchange & hepatic portal system)','물을 미는 힘과 당기는 힘, 간을 거치는 정맥.']
],
steps:[
 {q:'혈압 "120/80"의 두 숫자는 무엇일까? 피는 왜 흐르고, 무엇이 흐름을 막을까?',
  hint:'피는 압력이 높은 곳에서 낮은 곳으로 흐른다. 가는 관, 끈적한 액체, 긴 관은 흐름을 방해한다.',
  title:'흐름, 압력, 저항',
  body:`<ul><li><b>Blood pressure</b>: 혈액이 혈관벽을 미는 힘(mm Hg). 보통 큰 동맥의 압력을 말한다. <b>systolic pressure</b>(심실 수축 때 최고) / <b>diastolic pressure</b>(이완 때 최저). 차이가 <b>pulse pressure</b>. 평균 동맥압 MAP ≈ diastolic + pulse pressure/3.</li>
<li>흐름(F)은 압력 차(ΔP)에 비례하고 저항(R)에 반비례: <b>F = ΔP / R</b>.</li>
<li>저항을 만드는 요인: 혈액의 점도(viscosity), 혈관 길이, 그리고 가장 중요한 <b>혈관 지름</b>. 저항은 반지름의 4제곱에 반비례해서, 반지름이 반으로 줄면 저항은 16배가 된다. 그래서 <b>arteriole</b>의 수축·확장이 혈압과 혈류 분배를 크게 바꾼다.</li>
<li>혈압은 대동맥에서 가장 높고 동맥 → 세동맥에서 크게 떨어지며, 정맥과 대정맥에서 거의 0에 가깝다.</li></ul>`},
 {q:'호스 끝을 손가락으로 반쯤 막으면 물이 더 세게 뿜어진다. 혈관이 좁아지면 피의 속도는?',
  hint:'1초에 지나가는 피의 양은 같아야 한다. 양 = 단면적 × 속도.',
  title:'속도와 단면적',
  body:`<ul><li>한 관 안에서 1초에 지나가는 피의 양은 어디서나 같다. 양 = 단면적 × 속도 → <b>단면적이 작아지면 속도가 빨라진다</b>.</li>
<li>그래서 좁아진(stenosis) 부위에서 혈류가 빨라지고, 지나고 나면 흐름이 흐트러진다(turbulence). 청진기로 들리는 잡음(bruit)이 생기기도 한다.</li>
<li>몸 전체로 보면 반대 현상도 있다: 모세혈관 하나는 가늘지만 수가 엄청나게 많아 <b>전체 단면적은 가장 넓다</b> → 모세혈관에서 혈류가 가장 느리고, 덕분에 교환할 시간이 생긴다.</li></ul>`},
 {q:'일어서면 피가 다리로 쏠리는데 왜 쓰러지지 않을까? 혈압이 며칠 동안 낮으면 몸은 무엇으로 오래 버틸까?',
  hint:'목과 대동맥활의 압력 센서, 그리고 신장이 피의 양을 조절한다.',
  title:'혈압 조절',
  body:`<ul><li><b>짧은 조절(초 단위)</b>: 목동맥 동(carotid sinus)과 대동맥활의 <b>baroreceptors</b>가 압력을 감지 → 뇌간의 cardiovascular center → 혈압이 떨어지면 교감신경 ↑(심박수·수축력 ↑, 세동맥 수축), 부교감 ↓.</li>
<li><b>호르몬</b>: epinephrine, norepinephrine(혈관 수축, 심장 자극), <b>ADH</b>(물 재흡수, 혈관 수축), <b>ANP</b>(심방이 늘어나면 분비, 나트륨·물 배출로 혈압 ↓).</li>
<li><b>긴 조절(신장)</b>: 혈압이 떨어지면 신장이 <b>renin</b> 분비 → angiotensinogen → angiotensin I → (ACE, 주로 폐) → <b>angiotensin II</b>: 혈관 수축, <b>aldosterone</b> 분비(나트륨·물 재흡수), ADH와 갈증 자극 → 혈액량과 혈압 ↑. 이 길을 <b>renin–angiotensin–aldosterone system</b>이라 한다(12, 13단원).</li></ul>`},
 {q:'모세혈관 벽 안팎으로 물은 어떻게 오갈까? 소화관의 정맥혈은 왜 곧장 IVC로 가지 않을까?',
  hint:'미는 힘은 혈압, 당기는 힘은 혈장 단백질. 먹은 것은 먼저 간의 검사를 받아야 한다.',
  title:'모세혈관 교환과 간문맥',
  body:`<p><b>모세혈관의 물 이동</b>(bulk flow):</p>
<ul><li>밖으로 미는 힘: <b>capillary hydrostatic pressure</b>(모세혈관 안의 혈압). 동맥 쪽 끝에서 크고 정맥 쪽 끝에서 작다.</li>
<li>안으로 당기는 힘: <b>colloid osmotic pressure</b>. 혈장 단백질, 특히 <b>albumin</b>이 모세혈관을 빠져나가지 못해 물을 끌어당긴다.</li>
<li>동맥 쪽 끝에서는 미는 힘이 이겨 물이 나가고(filtration), 정맥 쪽 끝에서는 당기는 힘이 이겨 일부가 돌아온다(reabsorption). 남는 물은 <b>림프관</b>이 거둬 간다(8단원).</li>
<li>미는 힘이 커지거나(정맥압 ↑), 당기는 힘이 줄거나(albumin ↓), 림프가 막히면 조직에 물이 고인다: <b>edema</b>. 배 안에 고이면 <b>ascites</b>.</li></ul>
<p><b>Hepatic portal system</b>: 위, 장, 비장, 췌장의 정맥혈 → <b>splenic vein</b> + <b>superior mesenteric vein</b>이 췌장 목 뒤에서 합쳐져 <b>hepatic portal vein</b> → <b>간의 모세혈관(sinusoids)</b> → hepatic veins → IVC. 흡수한 영양소와 독소를 간이 먼저 처리하기 위해서다. 이처럼 모세혈관망 두 개 사이에 정맥이 끼어 있는 구조를 portal system이라 한다.</p>`}
],
solve:`<ol>
<li><b>좁은 곳에서 빨라짐</b>: 1초에 지나는 피의 양은 같으므로, 단면적 × 속도가 일정하려면 단면적이 줄어든 협착 부위에서 속도가 커져야 한다.</li>
<li><b>간경변과 복수 ① 간문맥 압력</b>: 간이 딱딱해져 간 속 혈류 저항이 커지면, 간으로 들어가려는 간문맥의 압력이 오른다(portal hypertension). 그 앞쪽인 장과 비장의 모세혈관 hydrostatic pressure도 올라 물이 밖으로 더 밀려나 배 안에 고인다. 비장으로 피가 고여 비장도 커질 수 있다.</li>
<li><b>② albumin</b>: albumin은 간이 만든다. 간 기능이 떨어지면 albumin이 줄어 colloid osmotic pressure(당기는 힘)가 약해지고, 물이 혈관으로 덜 돌아온다.</li>
<li>두 경우 모두 "미는 힘 &gt; 당기는 힘"이 되어 물이 혈관 밖에 고인다. 같은 원리(F = ΔP/R, 모세혈관의 두 힘)가 두 현상을 설명한다. 진단은 의사의 몫이다.</li>
</ol>`,
sono:`<p>Doppler 초음파는 움직이는 적혈구에 부딪혀 돌아오는 소리의 주파수 변화로 혈류의 방향과 속도를 잽니다. 협착 정도를 속도 기준으로 나누는 기준표는 학회 지침을 따릅니다 (확인 필요). 간문맥의 굵기와 흐름 방향도 복부 초음파에서 보는 항목입니다.</p>`,
quiz:[
 {q:'혈관 반지름이 절반이 되면 저항은?',o:['2배','4배','8배','16배'],a:3,e:'저항은 반지름의 4제곱에 반비례.'},
 {q:'전체 단면적이 가장 넓어 혈류가 가장 느린 곳은?',o:['대동맥','세동맥','모세혈관','대정맥'],a:2,e:'수가 엄청나게 많아 전체 단면적이 가장 크다.'},
 {q:'모세혈관 안으로 물을 끌어당기는 힘을 주로 만드는 것은?',o:['적혈구','Albumin','포도당','나트륨'],a:1,e:'혈장 단백질의 colloid osmotic pressure.'},
 {q:'Hepatic portal vein을 이루는 두 정맥은?',o:['Renal vein + IVC','Splenic vein + superior mesenteric vein','Hepatic veins + IVC','Femoral + iliac veins'],a:1,e:'췌장 목 뒤에서 합류한다.'},
 {q:'Angiotensin II의 작용이 아닌 것은?',o:['혈관 수축','Aldosterone 분비 자극','갈증 자극','나트륨 배출 증가'],a:3,e:'나트륨 배출은 ANP의 작용이다.'}
],
terms:[['수축기 / 이완기 혈압','systolic / diastolic pressure',''],['맥압 / 평균동맥압','pulse pressure / MAP',''],['저항 / 점도','resistance / viscosity',''],['협착','stenosis',''],['압력수용체','baroreceptor',''],['레닌–안지오텐신–알도스테론계','renin–angiotensin–aldosterone system',''],['정수압 / 교질삼투압','hydrostatic / colloid osmotic pressure',''],['부종 / 복수','edema / ascites',''],['간문맥 / 간동굴','hepatic portal vein / sinusoids',''],['비장정맥 / 상장간막정맥','splenic vein / superior mesenteric vein',''],['문맥압 항진증','portal hypertension','']],
check:['Doppler 협착 기준 속도 (확인 필요)']
},

/* ---------------- 8 ---------------- */
{
id:'u08', no:8, title:'림프계와 면역', en:'Lymphatic System & Immunity', topic:'Lymphatic system',
problem:{
 title:'목의 콩알 같은 혹: 반응성 림프절일까',
 scene:`<p>감기를 앓은 뒤 목에 콩알 같은 덩어리가 만져진다는 환자가 왔습니다. 초음파에서 타원형 덩어리 가운데에 밝은 띠가 있고, 한쪽 오목한 곳으로 혈관이 드나듭니다.</p><p>선배: "이게 림프절이야. 가운데 밝은 부분은 <b>hilum</b>. 림프절이 왜 감기 뒤에 커지는지 설명해 봐. 그리고 비장도 림프 기관이라는 거 알지?"</p>`,
 mission:'림프가 어디서 생겨 어떤 길로 혈액에 돌아가는지 말하고, 림프절의 구조(들어오는 관, 나가는 관, hilum)와 하는 일을 설명하라. 감염 뒤 림프절이 커지는 이유를 면역 반응으로 설명하고, 비장이 림프절과 무엇이 같고 다른지 말하라.'
},
guess:'힌트: 7단원에서 모세혈관 밖으로 나간 물 중 일부는 돌아오지 않았다. 그 물은 어디로 갔을까? 공장(림프절)에서 일꾼(림프구)이 늘면 공장은?',
tools:[
 ['림프관과 림프의 흐름 (lymphatic vessels)','남는 물을 거두는 길.'],
 ['림프절 (lymph nodes)','여과기와 면역의 만남 장소.'],
 ['비장과 다른 림프 기관 (spleen, thymus, tonsils, MALT)','피를 거르는 기관.'],
 ['선천면역과 적응면역 (innate & adaptive immunity)','림프절이 왜 커지는지.']
],
steps:[
 {q:'모세혈관에서 빠져나와 돌아오지 못한 물은 어디로 갈까? 그 물은 결국 어디서 혈액과 다시 만날까?',
  hint:'한쪽이 막힌 작은 관이 조직 사이에 퍼져 있다. 끝은 목 아래 큰 정맥.',
  title:'림프관과 림프의 흐름',
  body:`<ul><li>조직에 남은 액체(interstitial fluid)가 <b>lymphatic capillaries</b>로 들어가면 <b>lymph</b>가 된다. 림프 모세관은 끝이 막혀 있고, 내피세포가 겹친 틈이 한 방향 밸브처럼 열려 단백질과 세균, 암세포도 들어갈 수 있다.</li>
<li>소장 융모의 림프 모세관 <b>lacteals</b>는 흡수한 지방을 받는다(10단원).</li>
<li>림프 모세관 → <b>lymphatic collecting vessels</b>(판막 있음, 중간중간 림프절 통과) → trunks → <b>right lymphatic duct</b>(오른팔, 오른쪽 머리·가슴) / <b>thoracic duct</b>(나머지 대부분, 배 쪽 시작 부위가 cisterna chyli) → 목 아래 <b>subclavian vein과 internal jugular vein이 만나는 곳</b>으로 혈액에 돌아간다.</li>
<li>림프를 움직이는 것: 심장 같은 펌프는 없고, 골격근 수축, 호흡 펌프, 관 벽의 평활근, 판막. 림프관이 막히면 림프부종(lymphedema).</li></ul>`},
 {q:'림프가 혈액으로 돌아가기 전에 거치는 콩 모양 기관은 무엇을 할까? 들어가는 관과 나가는 관은 몇 개일까?',
  hint:'들어가는 관이 많고 나가는 관이 적으면 안에서 흐름이 느려진다. 걸러 낼 시간이 생긴다.',
  title:'림프절',
  body:`<ul><li>목(cervical), 겨드랑이(axillary), 사타구니(inguinal), 그리고 배와 가슴 깊은 곳에 무리 지어 있다.</li>
<li>구조: 겉의 <b>capsule</b>, 바깥쪽 <b>cortex</b>(B 세포가 모인 follicle, germinal center), 안쪽 <b>medulla</b>(medullary cords와 sinus). 한쪽이 오목한 곳이 <b>hilum</b>.</li>
<li>흐름: 여러 개의 <b>afferent lymphatic vessels</b>가 볼록한 면으로 들어와 → sinus를 천천히 지나며 → hilum의 적은 수의 <b>efferent lymphatic vessels</b>로 나간다. 혈관(동맥, 정맥)도 hilum으로 드나든다.</li>
<li>하는 일: macrophage가 세균, 잔해, 암세포를 걸러 삼키고, 림프구가 항원을 만나 활성화된다.</li></ul>`},
 {q:'비장은 림프를 거를까, 피를 거를까? 흉선과 편도는 무엇을 할까?',
  hint:'비장에는 림프관이 들어오지 않는다. 2단원에서 늙은 적혈구가 어디서 부서졌는지 떠올리자.',
  title:'비장과 다른 림프 기관',
  body:`<ul><li><b>Spleen</b>: 왼쪽 윗배, 9~11번 갈비뼈 근처, 위의 뒤가쪽. 가장 큰 림프 기관. 림프가 아니라 <b>혈액</b>을 거른다.<br>– <b>white pulp</b>: 림프구가 모인 곳, 혈액 속 항원에 대한 면역 반응.<br>– <b>red pulp</b>: 늙거나 망가진 적혈구와 혈소판을 macrophage가 제거, 철 재활용, 혈소판 저장. 태아에서는 혈구를 만들기도 한다.<br>– hilum으로 splenic artery가 들어가고 splenic vein이 나와 간문맥으로 간다(7단원).</li>
<li><b>Thymus</b>: 흉골 뒤. T 세포가 성숙하는 곳. 어릴 때 크고 나이가 들면 지방으로 바뀐다.</li>
<li><b>Tonsils</b>(인두), <b>Peyer's patches</b>(소장 끝 ileum), <b>appendix</b>: 점막 관련 림프조직(<b>MALT</b>). 입과 장으로 들어오는 균을 지킨다.</li>
<li><b>Red bone marrow</b>: 모든 림프구가 태어나는 곳. B 세포는 골수에서, T 세포는 흉선에서 성숙한다.</li></ul>`},
 {q:'감기 바이러스가 들어오면 몸은 어떤 순서로 싸울까? 그 과정에서 림프절은 왜 커질까?',
  hint:'처음엔 누구에게나 쓰는 무기, 며칠 뒤엔 그 적만 노리는 맞춤 무기.',
  title:'선천면역과 적응면역',
  body:`<ul><li><b>Innate (nonspecific) defenses</b>: 피부와 점막(1차 방어선), phagocytes(neutrophil, macrophage), natural killer cells, <b>inflammation</b>(발적, 열감, 부기, 통증: 혈관이 확장되고 투과성이 커져 물과 단백질이 조직으로 나감), interferon, complement, 발열.</li>
<li><b>Adaptive (specific) defenses</b>: 특정 항원을 알아보고 기억한다.<br>– <b>antigen-presenting cells</b>(dendritic cell, macrophage)가 항원 조각을 림프절로 가져와 보여 준다.<br>– <b>Humoral immunity</b>: <b>B cells</b> → <b>plasma cells</b>가 <b>antibodies</b>(immunoglobulins: IgG, IgM, IgA, IgE, IgD)를 만든다.<br>– <b>Cellular immunity</b>: <b>helper T cells (CD4)</b>가 B와 T 세포를 돕고, <b>cytotoxic T cells (CD8)</b>가 감염된 세포를 직접 죽인다.<br>– <b>memory cells</b>가 남아 다음 감염 때 더 빠르고 세게 반응한다(백신의 원리).</li>
<li>항원을 만난 림프구가 림프절 안에서 <b>분열해 수가 늘고</b>, 염증으로 액체도 모여 림프절이 커지고 아프다: 반응성 림프절(reactive lymph node).</li></ul>`}
],
solve:`<ol>
<li><b>림프의 길</b>: 모세혈관에서 나간 액체 중 남는 것 → 림프 모세관 → 집합관(판막, 림프절 통과) → right lymphatic duct 또는 thoracic duct → subclavian vein과 internal jugular vein이 만나는 곳으로 혈액에 돌아간다.</li>
<li><b>림프절</b>: 여러 afferent vessel로 들어온 림프가 cortex와 medulla의 sinus를 천천히 지나며 macrophage에게 걸러지고 림프구와 만난 뒤, hilum의 efferent vessel로 나간다. hilum으로는 혈관도 드나든다. 초음파의 "가운데 밝은 띠와 혈관이 드나드는 오목한 곳"이 hilum이다.</li>
<li><b>감기 뒤 커지는 이유</b>: 항원을 만난 B·T 세포가 림프절 안에서 분열해 늘고 염증이 생겨 림프절이 커진다. 판단(반응성인지 아닌지)은 판독의의 몫이다.</li>
<li><b>비장</b>: 림프절처럼 림프구가 모여 면역 반응을 하는 기관이지만(white pulp), 림프가 아니라 혈액을 거르고 늙은 적혈구를 부순다(red pulp). 림프관이 들어오지 않는다.</li>
</ol>`,
sono:`<p>림프절 초음파에서는 모양, 크기, hilum이 보이는지, 혈관 분포 등을 봅니다. 정상과 이상을 가르는 기준은 부위와 지침마다 다릅니다 (확인 필요). 비장은 갈비뼈 사이로 왼쪽 옆구리에서 찍는 경우가 많습니다.</p>`,
quiz:[
 {q:'림프가 혈액으로 돌아가는 곳은?',o:['IVC 하부','Subclavian vein과 internal jugular vein이 만나는 곳','간문맥','폐정맥'],a:1,e:'thoracic duct와 right lymphatic duct가 목 아래 정맥각으로 들어간다.'},
 {q:'림프절에서 림프가 나가는 관은?',o:['Afferent vessels','Efferent vessels','Lacteals','Sinusoids'],a:1,e:'efferent vessel은 hilum으로 나간다.'},
 {q:'비장의 red pulp가 주로 하는 일은?',o:['T 세포 성숙','늙은 적혈구 제거','림프 여과','항체만 생산'],a:1,e:'red pulp의 macrophage가 늙은 적혈구와 혈소판을 제거한다.'},
 {q:'T 세포가 성숙하는 기관은?',o:['골수','흉선','비장','편도'],a:1,e:'B 세포는 골수, T 세포는 흉선.'},
 {q:'항체를 만드는 세포는?',o:['Cytotoxic T cell','Plasma cell','Neutrophil','Helper T cell'],a:1,e:'B 세포가 분화한 plasma cell이 항체를 만든다.'}
],
terms:[['림프 / 림프관','lymph / lymphatic vessel',''],['암죽관','lacteal',''],['가슴관','thoracic duct',''],['림프절 / 문','lymph node / hilum',''],['들림프관 / 날림프관','afferent / efferent lymphatic vessel',''],['비장 / 백색속질 / 적색속질','spleen / white pulp / red pulp',''],['흉선 / 편도','thymus / tonsil',''],['점막연관림프조직','MALT',''],['염증','inflammation',''],['체액면역 / 세포면역','humoral / cellular immunity',''],['형질세포 / 항체','plasma cell / antibody',''],['기억세포','memory cell','']],
check:['림프절 크기와 모양의 정상 기준 (확인 필요)']
},

/* ---------------- 9 ---------------- */
{
id:'u09', no:9, title:'호흡계', en:'Respiratory System', topic:'Respiratory system',
problem:{
 title:'폐 초음파에서 "미끄러짐"이 안 보인다',
 scene:`<p>교통사고 환자의 가슴에 프로브를 대자 갈비뼈 두 개와 그 사이 밝은 선(<b>pleural line</b>)이 보입니다. 정상인 쪽은 숨 쉴 때 이 선이 반짝이며 좌우로 미끄러집니다(<b>lung sliding</b>). 그런데 다친 쪽은 숨을 쉬는데도 선이 꼼짝하지 않습니다.</p><p>의사: "기흉(pneumothorax)일 수 있어." 선배가 묻습니다. "두 장의 막이 어디에 붙어 있었길래 미끄러지다가 멈췄을까? 그리고 공기가 들어가면 폐는 왜 쪼그라들까?"</p>`,
 mission:'폐를 싸는 두 장의 흉막과 그 사이 공간을 설명하고, 숨을 들이쉴 때 폐가 부풀어 오르는 원리를 압력으로 설명하라. 흉막강에 공기가 들어가면 왜 폐가 쪼그라드는지, 그리고 폐에서 산소와 이산화탄소가 어떻게 오가는지 말하라.'
},
guess:'힌트: 젖은 유리판 두 장은 미끄러지지만 잘 떨어지지 않는다. 주사기의 피스톤을 당기면 안의 압력은? 폐는 스스로 부풀 수 있을까?',
tools:[
 ['기도의 구조 (airway anatomy)','코에서 폐포까지.'],
 ['흉막과 폐 (pleura & lungs)','두 장의 막과 그 사이 압력.'],
 ['호흡 운동의 원리 (mechanics of breathing)','Boyle의 법칙, 횡격막.'],
 ['가스 교환과 운반 (gas exchange & transport)','분압, 헤모글로빈, 중탄산.']
],
steps:[
 {q:'숨을 들이쉬면 공기는 어떤 길로 폐포까지 갈까? 가스 교환은 어디서만 일어날까?',
  hint:'나무를 거꾸로 세운 모양. 굵은 줄기에서 가지, 잔가지, 그리고 포도송이.',
  title:'기도의 구조',
  body:`<ul><li><b>Conducting zone</b>(공기의 통로, 데우고 적시고 거름): nose/nasal cavity → <b>pharynx</b>(nasopharynx, oropharynx, laryngopharynx) → <b>larynx</b>(성대, 음식이 들어오면 <b>epiglottis</b>가 덮음) → <b>trachea</b>(C자 연골, 뒤쪽은 식도와 맞닿음) → 오른·왼 <b>main bronchi</b> → lobar → segmental bronchi → bronchioles → terminal bronchioles.</li>
<li>기도 점막: 섬모가 있는 위중층원주상피 + 점액(goblet cells) = 먼지를 위로 쓸어 올리는 mucociliary escalator.</li>
<li><b>Respiratory zone</b>(가스 교환): respiratory bronchioles → alveolar ducts → <b>alveoli</b>. 폐포 벽은 얇은 <b>type I cells</b>, 그리고 <b>surfactant</b>를 만들어 폐포가 쪼그라들지 않게 하는 <b>type II cells</b>. 폐포와 모세혈관 벽이 합쳐진 얇은 막이 <b>respiratory membrane</b>.</li>
<li>오른 주기관지가 더 굵고 짧고 수직에 가까워 이물질이 오른쪽으로 잘 들어간다.</li></ul>`},
 {q:'폐 바깥과 가슴벽 안쪽에는 각각 무엇이 붙어 있을까? 그 사이 공간의 압력은 대기압보다 높을까 낮을까?',
  hint:'4단원 심막과 같은 두 겹 주머니. 폐는 탄력이 있어 늘 쪼그라들려 하고, 가슴벽은 바깥으로 벌어지려 한다.',
  title:'흉막과 폐',
  body:`<ul><li>폐: 오른폐 <b>3엽</b>(upper, middle, lower), 왼폐 <b>2엽</b>(심장 자리 cardiac notch 때문). 아래 넓은 면 base는 횡격막 위, 위 끝 apex는 빗장뼈 위까지.</li>
<li><b>Visceral pleura</b>: 폐 표면에 붙음. <b>Parietal pleura</b>: 가슴벽 안쪽, 횡격막, 종격에 붙음. 사이 <b>pleural cavity</b>에 아주 얇은 장액 층이 있어 두 막이 미끄러지면서도 떨어지지 않는다(젖은 유리판처럼).</li>
<li><b>Intrapleural pressure</b>는 늘 폐포 압력과 대기압보다 <b>낮다</b>(음압). 폐의 탄력은 안으로 당기고 가슴벽은 바깥으로 당겨 두 막 사이에 빨아들이는 힘이 생기기 때문이다. 이 음압이 폐를 가슴벽에 붙여 펴 놓는다.</li>
<li>흉막강에 공기가 들어가면(<b>pneumothorax</b>) 음압이 사라져 폐가 자기 탄력으로 쪼그라든다(<b>atelectasis</b>, collapse). 액체가 고이면 <b>pleural effusion</b>.</li></ul>`},
 {q:'폐에는 근육이 없다. 그런데 어떻게 공기가 빨려 들어올까?',
  hint:'주사기의 부피를 키우면 안의 압력이 내려가 공기가 들어온다.',
  title:'호흡 운동의 원리',
  body:`<ul><li><b>Boyle's law</b>: 온도가 같을 때 기체의 압력과 부피는 반비례(P₁V₁ = P₂V₂).</li>
<li><b>Inspiration</b>(능동): <b>diaphragm</b>이 수축해 아래로 평평해지고(phrenic nerve), external intercostals가 갈비뼈를 들어 올림 → 흉강 부피 ↑ → 흉막이 붙어 있으므로 폐도 함께 늘어남 → 폐포 압력이 대기압보다 낮아짐 → 공기 유입.</li>
<li><b>Expiration</b>(안정 시 수동): 근육이 이완하고 폐의 탄력으로 부피 ↓ → 폐포 압력 &gt; 대기압 → 공기 배출. 세게 내쉴 때는 internal intercostals와 복근이 돕는다.</li>
<li>폐활량 용어: tidal volume(평상시 한 번, 약 500 mL), IRV, ERV, residual volume(최대로 내쉬어도 남는 양), vital capacity = TV + IRV + ERV.</li>
<li>호흡 조절: 연수(medulla)와 교뇌(pons)의 호흡 중추. 가장 강한 자극은 혈중 <b>CO₂ 상승</b>(이에 따른 pH 하강). 산소가 아주 낮을 때 말초 화학수용체가 반응한다.</li></ul>`},
 {q:'폐포의 산소는 왜 혈액으로 들어가고, 이산화탄소는 왜 반대로 나올까? 혈액은 이 둘을 어떤 형태로 실어 나를까?',
  hint:'기체는 분압이 높은 곳에서 낮은 곳으로 확산한다. CO₂는 물과 만나 다른 물질이 된다.',
  title:'가스 교환과 운반',
  body:`<ul><li><b>Partial pressure</b>: 혼합 기체에서 각 기체가 차지하는 압력. 각 기체는 자기 분압이 높은 쪽에서 낮은 쪽으로 확산한다.</li>
<li><b>External respiration</b>(폐): 폐포 P<sub>O₂</sub> 약 104 mm Hg &gt; 폐로 들어오는 정맥혈 약 40 → O₂가 혈액으로. 정맥혈 P<sub>CO₂</sub> 약 45 &gt; 폐포 약 40 → CO₂가 폐포로. 막이 얇고 면적이 넓어 빠르다.</li>
<li><b>Internal respiration</b>(조직): 반대 방향.</li>
<li>O₂ 운반: 약 98.5%가 <b>hemoglobin</b>에 결합(oxyhemoglobin), 나머지는 녹아서. 조직의 CO₂ ↑, 산성 ↑, 온도 ↑에서 Hb가 O₂를 더 잘 내놓는다(Bohr effect).</li>
<li>CO₂ 운반: 대부분(약 70%) <b>bicarbonate (HCO₃⁻)</b>로. 적혈구 안 carbonic anhydrase가 CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻를 빠르게 만든다. 일부는 Hb에 붙고(약 20%), 일부는 녹아서(약 7~10%). 이 반응이 혈액 pH와 연결된다(13단원).</li></ul>`}
],
solve:`<ol>
<li><b>두 장의 흉막</b>: 폐 표면의 visceral pleura와 가슴벽 안쪽의 parietal pleura. 그 사이 pleural cavity에는 얇은 장액만 있어 두 막이 붙은 채 미끄러진다. 초음파의 pleural line이 이 두 막이 만나는 자리이고, 숨 쉴 때의 미끄러짐이 lung sliding이다.</li>
<li><b>들숨 원리</b>: 횡격막과 바깥갈비사이근이 수축해 흉강이 커지면, 흉막의 음압 덕에 폐도 함께 늘어나 폐포 압력이 대기압보다 낮아진다(Boyle's law). 그래서 공기가 들어온다.</li>
<li><b>기흉</b>: 흉막강에 공기가 들어가면 두 막이 떨어지고 음압이 사라진다. 폐는 자기 탄력으로 쪼그라든다. 두 막이 떨어져 있으면 가슴벽 쪽에서 폐 표면의 움직임이 보이지 않으므로, 미끄러짐이 사라진 것이 기흉의 단서가 될 수 있다. 판단은 의사의 몫이다.</li>
<li><b>가스 교환</b>: 폐포의 O₂ 분압이 혈액보다 높아 O₂가 혈액으로, 혈액의 CO₂ 분압이 폐포보다 높아 CO₂가 폐포로 확산한다. O₂는 주로 Hb에, CO₂는 주로 HCO₃⁻ 형태로 운반된다.</li>
</ol>`,
sono:`<p>공기는 초음파를 거의 통과시키지 않아 정상 폐 자체는 잘 보이지 않고, 흉막선과 그 아래 반복되는 인공물(artifact)을 해석합니다. 폐 초음파의 판정 기준은 응급의학 지침의 영역입니다 (확인 필요). 흉막삼출(pleural effusion)은 액체라서 초음파로 잘 보입니다.</p>`,
quiz:[
 {q:'Surfactant를 만드는 세포는?',o:['Type I alveolar cells','Type II alveolar cells','Goblet cells','Alveolar macrophages'],a:1,e:'surfactant는 폐포 표면장력을 낮춰 쪼그라듦을 막는다.'},
 {q:'정상 상태의 intrapleural pressure는?',o:['대기압보다 높다','대기압과 같다','대기압보다 낮다(음압)','폐포 압력보다 높다'],a:2,e:'폐의 탄력과 가슴벽의 반대 방향 당김 때문.'},
 {q:'들숨의 주된 근육은?',o:['Internal intercostals','Diaphragm','Rectus abdominis','Sternocleidomastoid'],a:1,e:'횡격막이 수축해 아래로 내려간다.'},
 {q:'혈액에서 CO₂의 가장 많은 운반 형태는?',o:['녹은 CO₂','Hb에 결합','Bicarbonate ion','Carbonic acid'],a:2,e:'약 70%가 HCO₃⁻로 운반된다.'},
 {q:'오른폐의 엽 수는?',o:['1','2','3','4'],a:2,e:'오른폐 3엽, 왼폐 2엽.'}
],
terms:[['인두 / 후두 / 후두덮개','pharynx / larynx / epiglottis',''],['기관 / 주기관지','trachea / main bronchus',''],['세기관지 / 폐포','bronchiole / alveolus',''],['계면활성제','surfactant',''],['벽측 / 장측 흉막','parietal / visceral pleura',''],['흉막강','pleural cavity',''],['기흉 / 흉막삼출','pneumothorax / pleural effusion',''],['무기폐','atelectasis',''],['횡격막 / 횡격신경','diaphragm / phrenic nerve',''],['일회호흡량 / 폐활량','tidal volume / vital capacity',''],['분압','partial pressure',''],['탄산탈수효소','carbonic anhydrase','']],
check:['폐 초음파 판정 기준 (확인 필요)','분압 수치는 교재 기준이며 교재마다 약간 다름']
},

/* ---------------- 10 ---------------- */
{
id:'u10', no:10, title:'소화관과 복막', en:'GI Tract & Peritoneum', topic:'Digestive system',
problem:{
 title:'오른쪽 아랫배가 아픈 아이, "맹장 찾아봐"',
 scene:`<p>열이 나고 배꼽 주위에서 시작한 통증이 오른쪽 아랫배로 옮겨 간 10살 아이가 왔습니다. 의뢰서: <b>"RLQ pain, r/o appendicitis"</b>.</p><p>선배가 장을 비춥니다. "장은 단면을 보면 <b>밝고 어두운 층이 번갈아</b> 보여. 그 층이 뭔지 알아야 장인지 아닌지 알아. 그리고 막창자꼬리(appendix)는 큰창자의 어디에 붙어 있지? 주변에 물이 고이면 그건 어느 공간이야?"</p>`,
 mission:'소화관 벽의 네 층을 안에서 밖으로 말하고, 입에서 항문까지 소화관의 순서와 appendix의 위치를 설명하라. 복막이 무엇이며 염증이 생긴 장 주변의 액체가 고이는 공간이 어디인지, 왜 통증이 배꼽 주위에서 시작해 옮겨 갔을지 설명하라.'
},
guess:'힌트: 관 모양 장기의 벽은 대부분 같은 설계도를 따른다. 장을 싸는 막은 심막, 흉막과 같은 두 겹이다. 내장의 통증은 어디가 아픈지 정확히 알려 줄까?',
tools:[
 ['소화관 벽의 네 층 (layers of the GI tract wall)','mucosa부터 serosa까지.'],
 ['입에서 항문까지 (organs of the alimentary canal)','순서와 각 부위의 일.'],
 ['복막 (peritoneum)','두 겹의 막, 장간막, 복막강.'],
 ['소화와 흡수 (digestion & absorption)','기계적·화학적 소화, 융모.']
],
steps:[
 {q:'식도부터 대장까지 벽을 단면으로 자르면 몇 겹일까? 각 층은 무엇을 할까?',
  hint:'안쪽 점막, 혈관과 신경이 많은 층, 두 겹 근육, 바깥 막.',
  title:'소화관 벽의 네 층',
  body:`<ol><li><b>Mucosa</b>: 상피(대부분 단층원주상피, 입·식도·항문은 중층편평상피), lamina propria(결합조직, MALT), muscularis mucosae. 흡수와 분비.</li>
<li><b>Submucosa</b>: 혈관, 림프관, 신경얼기(submucosal plexus)가 많은 결합조직.</li>
<li><b>Muscularis externa</b>: 안쪽 <b>circular layer</b> + 바깥쪽 <b>longitudinal layer</b>. 사이에 myenteric plexus. 내용물을 섞고 밀어낸다(<b>peristalsis</b>, segmentation). 위는 여기에 oblique layer가 하나 더 있다.</li>
<li><b>Serosa</b>: 바깥 장막 = visceral peritoneum. 식도처럼 복강 밖에 있는 부분은 결합조직(adventitia)으로 싸여 있다.</li></ol>`},
 {q:'음식은 입에서 항문까지 어떤 순서로 지날까? appendix는 큰창자의 어느 부분에 붙어 있을까?',
  hint:'소장의 세 부분, 대장의 시작은 오른쪽 아래의 막다른 주머니.',
  title:'입에서 항문까지',
  body:`<p>mouth → pharynx → <b>esophagus</b> → <b>stomach</b> → <b>small intestine</b> → <b>large intestine</b> → anus.</p>
<ul><li><b>Stomach</b>: cardia, fundus, body, pyloric antrum, <b>pylorus</b>(pyloric sphincter). 안쪽 주름 rugae. parietal cells(HCl, intrinsic factor), chief cells(pepsinogen).</li>
<li><b>Small intestine</b>(가장 긴 부분): <b>duodenum</b>(C자, 췌장 머리를 감쌈, 담즙과 췌액이 들어옴) → <b>jejunum</b> → <b>ileum</b>(ileocecal valve로 대장과 연결).</li>
<li><b>Large intestine</b>: <b>cecum</b>(오른쪽 아랫배의 막다른 주머니) → <b>appendix</b>는 cecum에 붙은 가는 관(벽에 림프조직이 많음, 8단원) → ascending colon → hepatic flexure → transverse colon → splenic flexure → descending colon → sigmoid colon → rectum → anal canal.</li>
<li>대장의 겉모양: 세로근이 세 줄 띠(teniae coli)로 모여 주머니(haustra)를 만든다. 대장은 주로 물과 전해질을 흡수하고, 장내 세균이 일부 비타민을 만든다.</li></ul>`},
 {q:'장은 배 안에서 왜 엉키지 않고, 무엇에 매달려 있을까? 장 주변에 액체나 고름이 고이면 어느 공간일까?',
  hint:'4단원 심막, 9단원 흉막과 같은 두 겹 막. 일부 장기는 막 뒤에 숨어 있다.',
  title:'복막',
  body:`<ul><li><b>Parietal peritoneum</b>(복벽 안쪽) + <b>visceral peritoneum</b>(장기 표면 = serosa). 사이의 <b>peritoneal cavity</b>에 소량의 장액. 액체가 많이 고이면 ascites(7단원), 염증이 퍼지면 <b>peritonitis</b>.</li>
<li><b>Mesentery</b>: 두 겹 복막이 붙어 만든 막. 장을 뒤 복벽에 매달고, 그 사이로 혈관·림프관·신경이 지나간다. <b>greater omentum</b>은 위에서 앞치마처럼 늘어져 장을 덮고 염증 부위를 감싸기도 한다. lesser omentum은 위와 간 사이.</li>
<li><b>Retroperitoneal</b>(복막 뒤에 있는) 장기: 대부분의 duodenum, pancreas, ascending·descending colon, <b>kidneys</b>, adrenal glands, aorta, IVC. 반대로 stomach, jejunum, ileum, transverse·sigmoid colon, liver, spleen은 intraperitoneal.</li>
<li>누운 자세에서 복막강의 가장 낮은 곳: 위쪽 배에서는 간과 오른신장 사이(hepatorenal recess, Morison's pouch), 골반에서는 직장 앞의 오목한 곳(rectouterine pouch 또는 rectovesical pouch). 그래서 액체는 이런 곳에 먼저 고인다.</li></ul>`},
 {q:'음식은 어떻게 잘게 쪼개지고, 소장은 그 작은 분자를 어떻게 빠르게 흡수할까? 내장의 통증은 왜 위치가 흐릴까?',
  hint:'씹고 섞는 것과 효소로 자르는 것은 다르다. 주름 위의 손가락, 손가락 위의 솔.',
  title:'소화와 흡수',
  body:`<ul><li><b>Mechanical digestion</b>: 씹기, 위의 섞기, 소장의 segmentation. <b>Chemical digestion</b>: 효소로 분자를 자름. 탄수화물(입의 salivary amylase, 췌장 amylase, 소장 brush border 효소 → 단당류), 단백질(위 pepsin, 췌장 trypsin 등 → 아미노산), 지방(담즙이 유화 → 췌장 lipase → 지방산과 monoglyceride, 11단원).</li>
<li>소장의 넓은 면적: circular folds → <b>villi</b>(융모, 안에 모세혈관과 lacteal) → <b>microvilli</b>(brush border).</li>
<li>흡수: 단당류와 아미노산은 모세혈관 → 간문맥 → 간(7단원). 지방은 chylomicron이 되어 <b>lacteal</b> → 림프(8단원).</li>
<li>내장 통증: 장을 감싸는 visceral peritoneum의 통증 신호는 위치가 흐릿하게 배꼽 주위 같은 정중선에서 느껴지기 쉽다. 염증이 옆의 parietal peritoneum까지 닿으면 그 위치가 정확히 아프다.</li></ul>`}
],
solve:`<ol>
<li><b>벽의 네 층(안 → 밖)</b>: mucosa → submucosa → muscularis externa(circular, longitudinal) → serosa. 초음파에서 장 단면의 밝고 어두운 층이 번갈아 보이는 것은 이 층들이 소리를 다르게 반사하기 때문이며, 어느 층이 밝고 어두운지는 교재로 (확인 필요).</li>
<li><b>순서</b>: 입 → 인두 → 식도 → 위 → 십이지장 → 공장 → 회장 → (ileocecal valve) → cecum → 상행·횡행·하행·S상결장 → 직장 → 항문. appendix는 오른쪽 아랫배 cecum에 붙은 막다른 가는 관이다.</li>
<li><b>복막과 액체</b>: 장 표면의 visceral peritoneum과 복벽의 parietal peritoneum 사이가 peritoneal cavity다. 염증 주변의 액체는 이 공간에 고이며, 누운 자세에서 낮은 곳(Morison's pouch, 골반 오목한 곳)으로 모이기 쉽다.</li>
<li><b>통증의 이동</b>: 처음에는 장 자체(visceral) 통증이라 위치가 흐릿하게 배꼽 주위에서 느껴지고, 염증이 옆의 parietal peritoneum에 닿으면서 오른쪽 아랫배로 위치가 분명해질 수 있다. 진단은 의사의 몫이다.</li>
</ol>`,
sono:`<p>장 초음파의 층 구조를 흔히 "gut signature"라 부릅니다. appendix를 찾을 때 프로브로 천천히 누르며 장의 가스를 밀어내는 방법(graded compression)을 쓴다고 알려져 있습니다 (확인 필요). FAST 검사에서 Morison's pouch와 골반을 보는 이유가 3번 풀이의 "가장 낮은 곳"입니다.</p>`,
quiz:[
 {q:'소화관 벽에서 peristalsis를 만드는 층은?',o:['Mucosa','Submucosa','Muscularis externa','Serosa'],a:2,e:'안쪽 circular, 바깥쪽 longitudinal 근육층.'},
 {q:'Appendix가 붙어 있는 곳은?',o:['Ileum','Cecum','Sigmoid colon','Duodenum'],a:1,e:'오른쪽 아랫배 cecum의 막다른 관.'},
 {q:'Retroperitoneal 장기가 아닌 것은?',o:['Kidney','Pancreas','Stomach','Ascending colon'],a:2,e:'위는 intraperitoneal이다.'},
 {q:'지방이 흡수되어 들어가는 관은?',o:['모세혈관 → 간문맥','Lacteal → 림프','담관','췌관'],a:1,e:'chylomicron이 lacteal로 들어간다.'},
 {q:'누운 자세에서 위쪽 복강의 액체가 먼저 고이기 쉬운 곳은?',o:['Hepatorenal recess (Morison\'s pouch)','Pericardial cavity','Pleural cavity','Retroperitoneum'],a:0,e:'간과 오른신장 사이.'}
],
terms:[['점막 / 점막하층','mucosa / submucosa',''],['근육층 / 장막','muscularis externa / serosa',''],['연동운동','peristalsis',''],['십이지장 / 공장 / 회장','duodenum / jejunum / ileum',''],['맹장 / 막창자꼬리','cecum / appendix',''],['결장 / 직장','colon / rectum',''],['복막 / 복막강','peritoneum / peritoneal cavity',''],['장간막 / 큰그물막','mesentery / greater omentum',''],['복막후','retroperitoneal',''],['간신장오목','hepatorenal recess (Morison\'s pouch)',''],['융모 / 미세융모','villi / microvilli',''],['복막염','peritonitis','']],
check:['장벽 층별 에코(밝고 어두움)의 대응 (확인 필요)','Appendix 검사 방법 (확인 필요)']
}
);
