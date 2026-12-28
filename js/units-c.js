window.UNITS = window.UNITS || [];
window.UNITS.push(
/* ---------------- 11 ---------------- */
{
id:'u11', no:11, title:'간, 담낭, 췌장', en:'Liver, Gallbladder & Pancreas', topic:'Digestive system',
problem:{
 title:'"검사 전 8시간 금식하세요"는 왜?',
 scene:`<p>담석이 의심되는 환자에게 예약 안내를 합니다. "검사 전 몇 시간 동안 아무것도 드시지 마세요." 환자가 묻습니다. "물 한 잔도요? 왜 굶어야 해요?"</p><p>검사 당일, 금식한 환자의 담낭은 크고 검게 부풀어 있어 안의 돌이 잘 보입니다. 그런데 바로 전에 아침을 먹고 온 다른 환자의 담낭은 쪼그라들어 벽만 두껍게 보입니다.</p>`,
 mission:'담즙이 어디서 만들어져 어디에 저장되고 어떤 관을 따라 어디로 나가는지 말하라. 기름진 음식을 먹으면 담낭이 왜 쪼그라드는지 호르몬으로 설명하고, 왜 금식이 필요한지 말하라. 담관 끝이 막히면 황달과 췌장염이 함께 올 수 있는 이유도 설명하라.'
},
guess:'힌트: 담즙은 담낭이 만들까, 간이 만들까? 음식이 십이지장에 도착했다는 소식은 누가 담낭에 전할까? 담관과 췌관은 마지막에 어디서 만날까?',
tools:[
 ['간의 구조와 하는 일 (liver)','엽, 소엽, 혈액의 이중 공급, 대사.'],
 ['담즙과 담관 (bile & biliary tree)','담즙의 성분과 흐르는 길.'],
 ['췌장 (pancreas)','외분비와 내분비, 위치와 이웃 혈관.'],
 ['소화 호르몬 (CCK, secretin, gastrin)','담낭을 짜고 췌액을 부르는 신호.']
],
steps:[
 {q:'간은 피를 두 군데서 받는다. 어디서 받고, 피는 간 안에서 어떻게 흐를까? 간은 무슨 일을 할까?',
  hint:'7단원의 간문맥, 그리고 대동맥 가지에서 오는 간동맥.',
  title:'간의 구조와 하는 일',
  body:`<ul><li>위치: 오른쪽 윗배, 횡격막 바로 아래. 가장 큰 샘. <b>right, left lobe</b>(앞면에서 falciform ligament로 나뉨), 아랫면의 작은 caudate lobe, quadrate lobe. 영상의학에서는 혈관을 기준으로 여러 구역(segments)으로 나누기도 한다.</li>
<li><b>Porta hepatis</b>(간문): 간 아랫면의 문. hepatic portal vein과 <b>hepatic artery proper</b>가 들어오고, <b>hepatic ducts</b>(담즙)가 나간다. 이 셋이 함께 다니는 것을 portal triad라 한다.</li>
<li>피의 약 3/4은 간문맥(영양소가 많고 산소는 적음), 약 1/4은 간동맥(산소가 많음)에서 온다.</li>
<li>현미경 단위 <b>liver lobule</b>: 육각형 모서리에 portal triad, 가운데 <b>central vein</b>. 피는 모서리에서 <b>sinusoids</b>를 지나 가운데로 흐르며 hepatocytes가 처리한다. sinusoid 벽의 Kupffer cells(macrophage)가 세균과 늙은 적혈구를 잡는다. central vein → hepatic veins → IVC.</li>
<li>하는 일: 담즙 생산, 혈당 조절(glycogen 저장·분해), 혈장 단백질 생산(<b>albumin</b>, 응고인자), 해독, 지용성 비타민과 철 저장, 콜레스테롤 대사.</li></ul>`},
 {q:'담즙에는 소화효소가 있을까? 담즙은 간에서 십이지장까지 어떤 관을 지날까?',
  hint:'담즙은 기름을 작은 방울로 쪼개는 세제다. 나무가지 같은 관이 모였다가 옆으로 주머니(담낭)가 붙는다.',
  title:'담즙과 담관',
  body:`<ul><li><b>Bile</b>: 간세포가 만든다. 물, <b>bile salts</b>(지방을 작은 방울로 쪼개는 유화 emulsification, 효소는 없음), <b>bilirubin</b>(2단원의 heme 분해물), 콜레스테롤, 인지질, 전해질. 담즙염은 회장에서 다시 흡수되어 간으로 돌아와 재사용된다.</li>
<li><b>길</b>: 간 안의 작은 관 → <b>right and left hepatic ducts</b> → <b>common hepatic duct</b> → 담낭에서 나온 <b>cystic duct</b>와 합류 → <b>common bile duct</b> → 췌장 머리 뒤를 지나 → 대개 <b>main pancreatic duct</b>와 만나 <b>hepatopancreatic ampulla</b>(ampulla of Vater) → <b>major duodenal papilla</b>로 십이지장에 들어간다. 입구를 <b>hepatopancreatic sphincter</b>(sphincter of Oddi)가 조인다.</li>
<li><b>Gallbladder</b>: 간 아랫면의 주머니. 담즙을 <b>저장하고 물을 흡수해 농축</b>한다. 담즙을 만들지는 않는다. 식사 사이에는 sphincter가 닫혀 있어 담즙이 cystic duct를 거슬러 담낭으로 들어가 쌓인다.</li>
<li>담즙이 너무 진하거나 콜레스테롤이 많으면 돌(<b>gallstones</b>)이 생길 수 있다.</li></ul>`},
 {q:'췌장은 어디에 있고 무엇을 만들까? 초음파에서 췌장을 찾을 때 어떤 혈관을 이정표로 쓸까?',
  hint:'위 뒤, 복막 뒤에 가로로 누워 있다. 머리는 십이지장 C자 안, 꼬리는 비장 쪽. 뒤로 비장정맥이 지나간다.',
  title:'췌장',
  body:`<ul><li>위치: 위의 뒤, <b>retroperitoneal</b>. <b>head</b>(십이지장 C자 안) – neck – <b>body</b> – <b>tail</b>(비장 hilum 쪽).</li>
<li>이웃 혈관: <b>splenic vein</b>이 몸통 뒤를 따라 가고, 목 뒤에서 SMV와 합쳐 <b>portal vein</b>이 된다(7단원). SMA와 SMV가 목 뒤를 내려간다. 머리 오른쪽 뒤에 IVC, 몸통 뒤에 대동맥이 있다.</li>
<li><b>Exocrine</b>(대부분): <b>acinar cells</b>가 소화효소(trypsinogen 등 단백질 분해효소, pancreatic amylase, lipase, nucleases), <b>duct cells</b>가 <b>bicarbonate</b>가 많은 액체를 만들어 위산을 중화한다. 단백질 분해효소는 비활성형으로 나가 십이지장에서 활성화된다(췌장 자신을 녹이지 않도록).</li>
<li><b>Endocrine</b>: islets의 insulin, glucagon(1단원).</li></ul>`},
 {q:'담낭은 음식이 십이지장에 왔다는 것을 어떻게 알고 담즙을 짜낼까?',
  hint:'십이지장 벽 세포가 혈액으로 신호를 보낸다. 기름과 산이 신호를 켠다.',
  title:'소화 호르몬',
  body:`<div class="tbl"><table><tr><th>호르몬</th><th>어디서</th><th>무엇이 자극</th><th>작용</th></tr>
<tr><td><b>Gastrin</b></td><td>위(G cells)</td><td>위 안의 음식, 단백질</td><td>위산 분비 ↑, 위 운동 ↑</td></tr>
<tr><td><b>Cholecystokinin (CCK)</b></td><td>십이지장 벽</td><td><b>지방</b>과 단백질이 십이지장에 도착</td><td><b>담낭 수축</b>, hepatopancreatic sphincter 이완, 효소가 많은 췌액 분비, 위 비우기 늦춤</td></tr>
<tr><td><b>Secretin</b></td><td>십이지장 벽</td><td>산성 유미즙(chyme)</td><td>bicarbonate가 많은 췌액 분비, 담즙 생산 ↑, 위산 ↓</td></tr></table></div>
<p>신경으로도 조절된다: 부교감(vagus)은 소화 분비와 운동을 늘리고, 교감은 줄인다.</p>`}
],
solve:`<ol>
<li><b>담즙의 길</b>: 간세포가 만든다 → hepatic ducts → common hepatic duct → (cystic duct로 담낭에 저장·농축) → common bile duct → 대개 main pancreatic duct와 합쳐 hepatopancreatic ampulla → major duodenal papilla → 십이지장.</li>
<li><b>먹으면 쪼그라드는 이유</b>: 지방과 단백질이 십이지장에 오면 CCK가 분비되어 담낭이 수축하고 sphincter가 열려 담즙이 나간다. 그래서 식사 뒤에는 담낭이 비어 작아지고 벽이 두꺼워 보여 안의 돌이나 벽 상태를 판단하기 어렵다.</li>
<li><b>금식</b>: 굶으면 CCK 자극이 없어 담즙이 담낭에 차서 부풀고, 액체로 찬 담낭(검게 보임) 안의 돌이 잘 대비된다. 위장관 가스가 줄어드는 이점도 있다. 금식 시간과 물 허용 여부는 기관 지침을 따른다 (확인 필요).</li>
<li><b>담관 끝이 막히면</b>: 담즙이 내려가지 못해 bilirubin이 혈액으로 역류해 황달이 생길 수 있다. 담관과 췌관이 ampulla에서 만나는 경우가 많아, 그 자리가 돌로 막히면 췌액도 흐르지 못해 췌장염이 함께 올 수 있다. 진단은 의사의 몫이다.</li>
</ol>`,
sono:`<p>담관 굵기를 재서 늘어나 있는지(막힘의 단서) 보는데, 기준값은 나이와 담낭 절제 여부에 따라 다르다고 알려져 있습니다 (확인 필요). 췌장은 위의 가스에 가려지기 쉬워 splenic vein을 이정표로 찾습니다.</p>`,
quiz:[
 {q:'담즙을 만드는 기관은?',o:['담낭','간','췌장','십이지장'],a:1,e:'담낭은 저장하고 농축만 한다.'},
 {q:'Cystic duct와 common hepatic duct가 합쳐진 관은?',o:['Main pancreatic duct','Common bile duct','Hepatic portal vein','Thoracic duct'],a:1,e:'common bile duct가 십이지장으로 간다.'},
 {q:'담낭 수축을 일으키는 호르몬은?',o:['Secretin','Gastrin','Cholecystokinin','Insulin'],a:2,e:'지방이 십이지장에 오면 CCK가 분비된다.'},
 {q:'간 소엽에서 피가 흘러 모이는 곳은?',o:['Portal triad','Central vein','Bile canaliculi','Cystic duct'],a:1,e:'모서리 portal triad → sinusoid → 가운데 central vein.'},
 {q:'췌장 뒤를 따라 가는 이정표 혈관은?',o:['Splenic vein','Renal artery','Hepatic vein','Femoral vein'],a:0,e:'splenic vein이 췌장 몸통 뒤를 지난다.'}
],
terms:[['간문 / 간문 삼조','porta hepatis / portal triad',''],['간소엽 / 중심정맥','liver lobule / central vein',''],['간세포 / 쿠퍼세포','hepatocyte / Kupffer cell',''],['담즙 / 담즙산염','bile / bile salts',''],['유화','emulsification',''],['온간관 / 쓸개관 / 온쓸개관','common hepatic duct / cystic duct / common bile duct',''],['간췌관팽대부','hepatopancreatic ampulla (ampulla of Vater)',''],['오디 괄약근','sphincter of Oddi',''],['담석','gallstones (cholelithiasis)',''],['샘꽈리세포','acinar cell',''],['콜레시스토키닌 / 세크레틴','cholecystokinin / secretin','']],
check:['담낭 검사 전 금식 시간과 물 허용 여부 (확인 필요)','담관 굵기 기준값 (확인 필요)']
},

/* ---------------- 12 ---------------- */
{
id:'u12', no:12, title:'비뇨계', en:'Urinary System', topic:'Urinary system and renal physiology',
problem:{
 title:'신장 가운데가 검게 벌어졌다',
 scene:`<p>옆구리를 쥐어짜듯 아파하는 환자의 오른쪽 신장을 찍었더니, 신장 가운데의 밝은 부분이 <b>검은 주머니들로 벌어져</b> 서로 이어져 보입니다(<b>hydronephrosis</b>). 왼쪽 신장은 정상입니다.</p><p>같은 날 골반 초음파를 하러 온 다른 환자에게는 "검사 1시간 전에 물을 마시고 소변을 참아 오세요"라고 안내했습니다.</p>`,
 mission:'신장의 바깥에서 안으로의 구조와 소변이 만들어져 나가는 길을 말하라. 이 환자에서 신장 가운데가 왜 벌어졌을지 소변의 길로 설명하고, 오른쪽만 그렇다면 막힌 곳은 어디쯤일지 말하라. 신장이 소변을 만드는 세 과정과, 골반 검사 전에 방광을 채우는 이유도 설명하라.'
},
guess:'힌트: 소변은 신장 → 관 → 주머니 → 관 순서로 나간다. 물길 아래쪽이 막히면 위쪽은? 꽉 찬 방광은 소리에게 어떤 창이 될까?',
tools:[
 ['신장의 겉모습과 내부 (gross anatomy)','피질, 수질, 신우와 신배.'],
 ['네프론 (nephron)','소변을 만드는 단위와 그 혈관.'],
 ['소변 만들기 세 과정 (filtration, reabsorption, secretion)','GFR, 재흡수, 분비, 호르몬.'],
 ['요관, 방광, 요도 (ureters, bladder, urethra)','소변이 나가는 길.']
],
steps:[
 {q:'신장은 배의 어디에 있을까? 반으로 가르면 바깥부터 무엇이 보일까?',
  hint:'복막 뒤, 콩 모양. 바깥 껍질, 피라미드, 그리고 가운데 깔때기.',
  title:'신장의 겉모습과 내부',
  body:`<ul><li>위치: <b>retroperitoneal</b>, 대략 T12~L3 높이. <b>오른신장이 왼쪽보다 조금 낮다</b>(위에 간이 있어서). 신장 위에 부신(1단원).</li>
<li>싸는 층(안 → 밖): <b>fibrous capsule</b> → <b>perirenal fat</b> → renal fascia → pararenal fat.</li>
<li>안쪽 오목한 곳 <b>renal hilum</b>: renal artery, renal vein, ureter, 신경, 림프관이 드나든다.</li>
<li>내부: 바깥 <b>renal cortex</b> → 안쪽 <b>renal medulla</b>(삼각형 <b>renal pyramids</b>, 사이로 cortex가 renal columns로 파고듦) → 피라미드 끝 papilla → <b>minor calyx</b> → <b>major calyx</b> → <b>renal pelvis</b>(깔때기) → <b>ureter</b>. 가운데 지방과 신배, 혈관이 모인 공간이 renal sinus.</li>
<li>혈관: renal artery → segmental → interlobar → arcuate(피질과 수질 경계) → cortical radiate → <b>afferent arteriole</b> → glomerulus → <b>efferent arteriole</b> → peritubular capillaries / vasa recta → 정맥으로 돌아 renal vein → IVC. 신장은 심박출량의 약 1/4을 받는다.</li></ul>`},
 {q:'신장 하나에는 소변 공장이 약 100만 개 있다. 공장 하나는 어떻게 생겼을까?',
  hint:'공 모양 거름망과 길게 구부러진 관.',
  title:'네프론',
  body:`<ul><li><b>Renal corpuscle</b>: 모세혈관 뭉치 <b>glomerulus</b> + 이를 싸는 <b>glomerular (Bowman's) capsule</b>. 거름막: 구멍 뚫린 내피 + 기저막 + <b>podocytes</b>의 틈. 물과 작은 분자는 통과, 혈구와 대부분의 단백질은 통과 못함.</li>
<li><b>Renal tubule</b>: <b>proximal convoluted tubule (PCT)</b> → <b>nephron loop</b>(loop of Henle, 수질로 내려갔다 올라옴) → <b>distal convoluted tubule (DCT)</b> → <b>collecting duct</b>(여러 네프론이 공유) → papilla → calyx.</li>
<li>사구체가 들어오는 혈관(afferent)과 나가는 혈관(efferent) 모두 <b>세동맥</b>이어서 사구체 압력을 높게 유지하고 조절할 수 있다.</li>
<li><b>Juxtaglomerular complex</b>: DCT가 자기 사구체 옆을 지나는 곳. <b>granular (JG) cells</b>가 <b>renin</b>을 분비(7단원), macula densa가 관 속 NaCl을 감지.</li></ul>`},
 {q:'하루에 사구체를 통과해 걸러지는 액체는 약 180 L인데 소변은 1~2 L뿐이다. 나머지는 어디로 갔을까?',
  hint:'거르고, 되돌리고, 더 버린다.',
  title:'소변 만들기 세 과정',
  body:`<ol><li><b>Glomerular filtration</b>: 사구체 혈압이 물과 작은 용질을 캡슐로 밀어낸다(비선택적). 분당 걸러지는 양이 <b>GFR</b>(성인 약 120~125 mL/분, 교재 기준).</li>
<li><b>Tubular reabsorption</b>: 걸러진 것 중 몸에 필요한 것을 혈액으로 되돌림. 포도당과 아미노산은 거의 전부, 물과 Na⁺의 대부분이 <b>PCT</b>에서. nephron loop는 수질을 짜게 만들어 물을 다시 뺄 수 있게 한다.</li>
<li><b>Tubular secretion</b>: 혈액에서 관 속으로 더 버림(H⁺, K⁺, 일부 약물, creatinine).</li></ol>
<p>호르몬으로 미세 조정(13단원):</p>
<ul><li><b>ADH</b>: collecting duct에 물 통로(aquaporin) → 물 재흡수 ↑ → 진한 소변.</li>
<li><b>Aldosterone</b>: DCT·collecting duct에서 Na⁺ 재흡수(물이 따라감), K⁺ 배출.</li>
<li><b>ANP</b>: Na⁺와 물 배출 ↑.</li>
<li>PTH: Ca²⁺ 재흡수 ↑(1단원).</li></ul>
<p>신장은 그 밖에 EPO(2단원)와 renin을 분비하고, 비타민 D를 활성화한다.</p>`},
 {q:'신장에서 나온 소변은 어떻게 방광까지 내려갈까? 방광은 얼마나 늘어날 수 있고, 꽉 차면 골반 장기와 어떤 관계가 될까?',
  hint:'관 벽의 근육이 꿈틀거린다. 방광 벽은 늘어나는 특별한 상피다.',
  title:'요관, 방광, 요도',
  body:`<ul><li><b>Ureters</b>: 신우에서 방광까지 복막 뒤로 내려가는 관. 벽의 평활근이 <b>연동운동</b>으로 소변을 내린다. 방광 벽을 비스듬히 뚫고 들어가 방광이 차면 눌려 닫혀 역류를 막는다. 좁은 곳(신우와 요관 이음부, 골반 가장자리 혈관을 넘는 곳, 방광 입구)에 돌이 잘 걸린다.</li>
<li><b>Urinary bladder</b>: 골반 안, 치골결합 뒤. 벽은 늘어나는 <b>transitional epithelium (urothelium)</b>과 detrusor muscle. 바닥의 삼각형 <b>trigone</b>(두 요관 입구와 요도 입구). 비면 납작하고, 차면 위로 부풀어 배 쪽으로 올라온다.</li>
<li><b>Urethra</b>: 내요도괄약근(평활근, 불수의) + 외요도괄약근(골격근, 수의). 여성 요도는 짧고(약 3~4 cm), 남성은 길다(전립선을 지남).</li>
<li><b>Micturition</b>: 방광이 늘어나면 신장 수용체가 척수 반사를 일으키고, 뇌가 언제 비울지 조절한다.</li></ul>`}
],
solve:`<ol>
<li><b>구조와 길</b>: cortex → medulla(피라미드) → papilla → minor calyx → major calyx → renal pelvis → ureter → bladder → urethra. 소변은 네프론(사구체 → PCT → loop → DCT → collecting duct)에서 만들어진다.</li>
<li><b>가운데가 벌어진 이유</b>: 소변이 아래로 빠지지 못하면 위쪽의 renal pelvis와 calyx에 고여 부푼다. 소변(액체)이라 검게 보이고, 신배와 신우가 이어져 보인다(hydronephrosis).</li>
<li><b>막힌 곳</b>: 오른쪽만 그렇다면 양쪽이 공유하는 방광이나 요도보다 위, 즉 오른쪽 요관이나 신우–요관 이음부 쪽이 막혔을 가능성이 크다(예: 좁은 곳에 걸린 돌). 원인 판단은 의사의 몫이다.</li>
<li><b>세 과정</b>: 사구체 여과(하루 약 180 L) → 세관 재흡수(대부분 되돌림) → 세관 분비(더 버림). ADH, aldosterone이 물과 Na⁺ 재흡수를 조절한다.</li>
<li><b>방광 채우기</b>: 꽉 찬 방광은 액체 주머니라 소리를 잘 통과시키는 창(acoustic window)이 되고, 소리를 막는 장 가스를 위로 밀어내며, 뒤의 자궁·난소·전립선을 보기 좋게 만든다(14단원).</li>
</ol>`,
sono:`<p>신장 초음파에서는 길이, 피질 두께, 신우 확장 여부를 보고, 방광은 소변 본 뒤 남은 양(post-void residual)을 부피로 재기도 합니다. 정상 크기 기준과 확장 정도의 분류는 지침을 따릅니다 (확인 필요).</p>`,
quiz:[
 {q:'소변이 신배를 지나 모이는 깔때기 모양 공간은?',o:['Renal cortex','Renal pelvis','Renal column','Trigone'],a:1,e:'minor → major calyx → renal pelvis → ureter.'},
 {q:'포도당이 거의 전부 재흡수되는 곳은?',o:['Glomerulus','PCT','Nephron loop','Collecting duct'],a:1,e:'PCT가 재흡수의 대부분을 담당한다.'},
 {q:'Collecting duct의 물 재흡수를 늘리는 호르몬은?',o:['ANP','ADH','Renin','Calcitonin'],a:1,e:'aquaporin을 끼워 넣어 물을 되돌린다.'},
 {q:'Renin을 분비하는 세포는?',o:['Podocytes','Granular (JG) cells','Macula densa','Acinar cells'],a:1,e:'juxtaglomerular complex의 granular cells.'},
 {q:'오른신장이 왼쪽보다 약간 낮은 이유는?',o:['심장 때문','간이 위에 있어서','비장 때문','대동맥이 오른쪽이라서'],a:1,e:'간이 오른쪽 위를 차지한다.'}
],
terms:[['신장 피질 / 수질','renal cortex / medulla',''],['신장 피라미드','renal pyramid',''],['소신배 / 대신배 / 신우','minor calyx / major calyx / renal pelvis',''],['신문','renal hilum',''],['수신증','hydronephrosis',''],['사구체 / 보우만주머니','glomerulus / glomerular capsule',''],['근위세관 / 원위세관','PCT / DCT',''],['헨레고리 / 집합관','nephron loop / collecting duct',''],['사구체여과율','GFR',''],['요관 / 방광 / 요도','ureter / urinary bladder / urethra',''],['방광삼각','trigone',''],['이행상피','transitional epithelium','']],
check:['신장 크기·피질 두께 정상 기준 (확인 필요)','Hydronephrosis 분류 (확인 필요)','골반 검사 전 수분 섭취 지침 (확인 필요)']
},

/* ---------------- 13 ---------------- */
{
id:'u13', no:13, title:'체액, 전해질, 산염기', en:'Fluid, Electrolyte & Acid-Base Balance', topic:'Acid-base and fluid balance',
problem:{
 title:'토하고 설사한 환자: 납작한 IVC와 낮은 pH',
 scene:`<p>사흘 동안 토하고 설사한 환자가 어지러워합니다. 응급실 의사가 초음파로 IVC를 보니 숨을 들이쉴 때마다 <b>거의 완전히 납작</b>해집니다. 혈액검사에서 소변량은 적고 진하며, 동맥혈 가스(ABG)는 <b>pH 7.30, PaCO₂ 30 mm Hg, HCO₃⁻ 15 mEq/L</b>입니다.</p><p>의사: "탈수가 심하네. 그리고 산증이야. 몸은 벌써 보상하는 중이고."</p>`,
 mission:'몸의 물이 어떤 공간에 나뉘어 있는지 말하고, 이 환자에서 IVC가 납작하고 소변이 진한 이유를 ADH와 aldosterone으로 설명하라. 그리고 ABG를 읽어 산증인지 알칼리증인지, 호흡성인지 대사성인지, 몸이 어떻게 보상하고 있는지 설명하라.'
},
guess:'힌트: 혈관 안의 물이 줄면 정맥은? 몸이 물을 지키려 할 때 신장은 무엇을 할까? pH가 낮은데 CO₂도 낮다면 CO₂가 원인일까, 결과일까?',
tools:[
 ['체액의 칸 (body fluid compartments)','세포 안, 사이질, 혈장.'],
 ['물과 나트륨의 조절 (water & sodium regulation)','갈증, ADH, aldosterone, ANP.'],
 ['완충과 pH (buffers & pH)','탄산–중탄산 완충계.'],
 ['산염기 이상 읽기 (acid-base imbalances)','호흡성/대사성, 보상.']
],
steps:[
 {q:'몸무게의 절반 이상이 물이다. 이 물은 어디에 나뉘어 있을까?',
  hint:'세포 안과 밖. 세포 밖은 다시 혈관 안과 세포 사이.',
  title:'체액의 칸',
  body:`<ul><li>성인 몸의 약 50~60%가 물(나이, 성별, 지방량에 따라 다름).</li>
<li><b>Intracellular fluid (ICF)</b>: 약 2/3. 주된 양이온 <b>K⁺</b>.</li>
<li><b>Extracellular fluid (ECF)</b>: 약 1/3. 주된 양이온 <b>Na⁺</b>, 음이온 Cl⁻.<br>– <b>interstitial fluid</b>(세포 사이): ECF의 약 80%<br>– <b>plasma</b>(혈관 안): ECF의 약 20%</li>
<li>칸 사이 물 이동: 세포막은 <b>삼투(osmosis)</b>로, 모세혈관 벽은 hydrostatic pressure와 colloid osmotic pressure로(7단원). 물은 용질 농도(osmolality)가 높은 쪽으로 간다. 그래서 ECF의 Na⁺ 양이 ECF의 부피를 정한다.</li>
<li>물이 빠지는 길: 소변, 땀, 숨, 대변. 토하거나 설사하면 위액과 장액(물과 전해질)을 함께 잃는다.</li></ul>`},
 {q:'몸에 물이 부족하면 몸은 무엇으로 알아채고, 어떤 호르몬으로 물과 나트륨을 지킬까?',
  hint:'뇌는 진해진 피를, 신장과 혈관은 낮아진 압력을 감지한다.',
  title:'물과 나트륨의 조절',
  body:`<ul><li><b>진해짐(osmolality ↑)</b> → 시상하부 osmoreceptors → <b>갈증</b> + <b>ADH</b> 분비(posterior pituitary) → collecting duct의 물 재흡수 ↑ → 소변 양 ↓, 진해짐.</li>
<li><b>혈액량·혈압 ↓</b> → baroreceptors, 신장 → <b>renin–angiotensin–aldosterone</b> → aldosterone이 Na⁺ 재흡수(물이 따라감), angiotensin II가 혈관 수축과 갈증, ADH 자극(7, 12단원). 교감신경도 혈관을 조인다.</li>
<li>혈액량이 많으면 심방이 늘어나 <b>ANP</b> → Na⁺와 물 배출.</li>
<li>전해질 예: K⁺는 aldosterone이 배출을 늘린다. K⁺가 너무 높거나 낮으면 심장 리듬이 흔들린다(5단원). Ca²⁺는 PTH(1단원).</li></ul>`},
 {q:'혈액 pH는 왜 7.35~7.45의 좁은 범위로 유지될까? 산이 들어오면 무엇이 먼저 막아 낼까?',
  hint:'완충제는 스펀지처럼 H⁺를 흡수하거나 내놓는다. 9단원의 carbonic anhydrase 식을 다시 보자.',
  title:'완충과 pH',
  body:`<ul><li>pH가 낮을수록 H⁺가 많다(산성). 정상 동맥혈 pH 약 <b>7.35~7.45</b>. 단백질과 효소는 이 범위에서만 제대로 일한다.</li>
<li>세 단계 방어: ① <b>chemical buffers</b>(초 단위) ② <b>호흡</b>(분 단위, CO₂ 배출 조절) ③ <b>신장</b>(시간~일 단위, H⁺ 분비와 HCO₃⁻ 재흡수·생성. 가장 강력하지만 느림).</li>
<li>가장 중요한 ECF 완충계: <b>bicarbonate buffer system</b><br>CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻<br>산(H⁺)이 들어오면 HCO₃⁻가 받아 H₂CO₃ → CO₂로 바뀌어 폐로 나간다. 그래서 <b>CO₂는 "산", HCO₃⁻는 "염기"</b>로 생각한다.</li>
<li>다른 완충계: phosphate(세포 안, 소변), protein(Hb 포함).</li></ul>`},
 {q:'pH 7.30, PaCO₂ 30, HCO₃⁻ 15. 원인은 폐일까 대사일까? CO₂는 왜 낮을까?',
  hint:'먼저 pH로 산/알칼리, 다음에 pH와 같은 방향으로 움직인 값이 원인. 반대쪽 값은 보상.',
  title:'산염기 이상 읽기',
  body:`<p>교재의 대략적 정상값: pH 7.35~7.45, PaCO₂ 35~45 mm Hg, HCO₃⁻ 22~26 mEq/L (검사실마다 다름).</p>
<div class="tbl"><table><tr><th>이상</th><th>원인 값</th><th>예</th><th>보상</th></tr>
<tr><td>Respiratory acidosis</td><td>PaCO₂ ↑</td><td>숨을 잘 못 쉼(저환기)</td><td>신장이 HCO₃⁻ ↑</td></tr>
<tr><td>Respiratory alkalosis</td><td>PaCO₂ ↓</td><td>과호흡, 고산지대</td><td>신장이 HCO₃⁻ ↓</td></tr>
<tr><td>Metabolic acidosis</td><td>HCO₃⁻ ↓</td><td><b>심한 설사</b>(장액의 HCO₃⁻ 손실), 케톤산증, 젖산</td><td><b>호흡을 빠르고 깊게</b> → PaCO₂ ↓</td></tr>
<tr><td>Metabolic alkalosis</td><td>HCO₃⁻ ↑</td><td><b>심한 구토</b>(위산 HCl 손실)</td><td>호흡을 줄여 PaCO₂ ↑</td></tr></table></div>
<p>읽는 순서: ① pH: 7.35 미만이면 acidosis, 7.45 초과면 alkalosis. ② PaCO₂와 HCO₃⁻ 중 pH와 같은 방향(산성 쪽)으로 움직인 값이 원인. ③ 다른 값이 반대 방향으로 움직였으면 보상 중. pH가 아직 정상 범위 밖이면 부분 보상(partial compensation).</p>`}
],
solve:`<ol>
<li><b>체액의 칸</b>: 몸의 물 중 약 2/3가 세포 안(ICF), 1/3이 세포 밖(ECF). ECF는 사이질액(약 80%)과 혈장(약 20%)으로 나뉜다.</li>
<li><b>IVC가 납작한 이유</b>: 구토와 설사로 ECF와 혈장이 줄어 혈관 안 피의 양이 줄고 정맥 압력이 낮아진다. 벽이 얇은 IVC는 들숨 때 흉강 압력 변화에 따라 쉽게 납작해진다(6단원). 이것을 수액 판단에 쓰는 기준은 응급의학 지침의 영역이다 (확인 필요).</li>
<li><b>진한 소변</b>: 혈액이 진해지고 혈액량이 줄면 ADH와 renin–angiotensin–aldosterone이 작동해 물과 Na⁺를 최대한 되돌리므로 소변이 적고 진해진다.</li>
<li><b>ABG</b>: pH 7.30 → acidosis. HCO₃⁻ 15 → 정상보다 낮고 산성 쪽으로 움직였으므로 원인은 <b>대사성(metabolic acidosis)</b>. 설사로 장액의 bicarbonate를 잃은 것과 맞는다. PaCO₂ 30 → 정상보다 낮다. 폐가 숨을 빨리 쉬어 CO₂(산)를 버리는 <b>호흡성 보상</b> 중이다. pH가 아직 정상 범위 밖이므로 부분 보상이다. 구토만 심했다면 위산을 잃어 metabolic alkalosis 쪽으로 갈 수도 있어, 실제 결과는 두 손실의 균형에 달려 있다. 해석과 치료는 의사의 몫이다.</li>
</ol>`,
sono:`<p>응급실과 중환자실의 POCUS에서 IVC 굵기와 숨에 따른 변화를 체액 상태의 단서로 보기도 하지만, 기준값과 해석의 한계는 지침에서 확인해야 합니다 (확인 필요). 초음파사는 측정 위치와 방법을 정확히 지키는 것이 몫입니다.</p>`,
quiz:[
 {q:'세포 안 액체(ICF)의 주된 양이온은?',o:['Na⁺','K⁺','Ca²⁺','Cl⁻'],a:1,e:'ICF는 K⁺, ECF는 Na⁺.'},
 {q:'ECF 중 더 많은 부분은?',o:['혈장','사이질액','림프','뇌척수액'],a:1,e:'사이질액이 약 80%.'},
 {q:'pH 7.50, PaCO₂ 30, HCO₃⁻ 24이면?',o:['Respiratory acidosis','Respiratory alkalosis','Metabolic acidosis','Metabolic alkalosis'],a:1,e:'pH ↑(alkalosis), PaCO₂ ↓가 같은 방향 → 호흡성. HCO₃⁻는 정상이라 아직 보상 전.'},
 {q:'심한 구토로 생기기 쉬운 이상은?',o:['Metabolic acidosis','Metabolic alkalosis','Respiratory acidosis','Respiratory alkalosis'],a:1,e:'위산(HCl)을 잃어 염기가 상대적으로 많아진다.'},
 {q:'Metabolic acidosis에 대한 호흡의 보상은?',o:['숨을 줄여 CO₂를 모은다','숨을 빠르고 깊게 쉬어 CO₂를 버린다','신장이 HCO₃⁻를 버린다','변화 없음'],a:1,e:'CO₂(산)를 버려 pH를 올린다.'}
],
terms:[['세포내액 / 세포외액','intracellular / extracellular fluid',''],['사이질액','interstitial fluid',''],['삼투 / 삼투질농도','osmosis / osmolality',''],['삼투수용체','osmoreceptor',''],['항이뇨호르몬','antidiuretic hormone (ADH)',''],['심방나트륨이뇨펩타이드','atrial natriuretic peptide (ANP)',''],['완충계','buffer system',''],['중탄산','bicarbonate (HCO₃⁻)',''],['산증 / 알칼리증','acidosis / alkalosis',''],['호흡성 / 대사성','respiratory / metabolic',''],['보상','compensation',''],['동맥혈가스','arterial blood gas (ABG)','']],
check:['ABG 정상 범위는 검사실마다 다름 (확인 필요)','IVC 굵기·변화로 체액 상태를 판단하는 기준 (확인 필요)']
},

/* ---------------- 14 ---------------- */
{
id:'u14', no:14, title:'생식계', en:'Reproductive System', topic:'Reproductive system',
problem:{
 title:'같은 사람, 다른 주기, 다른 자궁내막',
 scene:`<p>같은 여성 환자를 한 달 안에 두 번 골반 초음파로 찍었습니다. 처음에는 자궁 가운데 내막이 <b>얇은 한 줄</b>이었고, 난소에는 작은 물주머니가 여러 개 있었습니다. 2주 뒤에는 내막이 <b>세 줄로 두꺼워</b>졌고, 한쪽 난소에 다른 것보다 큰 물주머니 하나가 보입니다. 다시 일주일 뒤에는 그 주머니 자리가 쪼그라들고 내막은 더 두껍고 밝게 보입니다.</p><p>선배: "날짜가 영상을 설명해. 마지막 생리 시작일(LMP)부터 물어봐."</p>`,
 mission:'자궁과 난소, 난관의 위치와 자궁벽의 층을 설명하라. 난소 주기(난포기, 배란, 황체기)와 자궁 주기(월경기, 증식기, 분비기)를 호르몬(FSH, LH, estrogen, progesterone)과 함께 연결해, 세 번의 영상이 주기의 어느 때인지 설명하라. 남성 생식기에서 고환과 정자의 길도 함께 정리하라.'
},
guess:'힌트: 물주머니는 난포다. 가장 큰 난포가 터지면 그 자리에는 무엇이 남을까? 내막을 두껍게 하는 호르몬과 "유지"하는 호르몬은 다르다.',
tools:[
 ['여성 생식기의 구조 (female anatomy)','자궁, 난관, 난소, 질과 인대.'],
 ['난소 주기 (ovarian cycle)','난포, 배란, 황체.'],
 ['자궁 주기와 호르몬 (uterine cycle & hormones)','내막이 두꺼워지고 떨어지는 이유.'],
 ['남성 생식기 (male anatomy)','고환, 정자의 길, 전립선.']
],
steps:[
 {q:'자궁은 골반 안에서 방광과 직장 사이 어디에 있을까? 자궁벽은 몇 겹이고 어느 층이 매달 변할까?',
  hint:'서양배를 거꾸로 세운 모양이 대개 방광 위로 앞으로 기울어 있다. 매달 떨어지는 것은 가장 안쪽 층.',
  title:'여성 생식기의 구조',
  body:`<ul><li><b>Uterus</b>: 방광 뒤, 직장 앞. 대개 앞으로 기울고 굽어 있다(anteverted, anteflexed). 부위: <b>fundus</b>(난관 입구 위), <b>body</b>, isthmus, <b>cervix</b>(질로 이어짐). 자궁과 직장 사이 오목한 곳이 <b>rectouterine pouch</b>(10단원의 골반에서 가장 낮은 곳).</li>
<li>자궁벽: <b>perimetrium</b>(바깥 장막) – <b>myometrium</b>(두꺼운 평활근, 분만 때 수축) – <b>endometrium</b>(안쪽 점막). endometrium의 <b>functional layer</b>는 매달 두꺼워지고 떨어지며, <b>basal layer</b>는 남아 다음 functional layer를 만든다.</li>
<li><b>Uterine tubes</b>(fallopian tubes): 자궁 위 양옆에서 난소 쪽으로. 끝의 손가락 모양 <b>fimbriae</b>가 난자를 받는다. 가장 넓은 <b>ampulla</b>에서 보통 수정이 일어난다.</li>
<li><b>Ovaries</b>: 자궁 양옆, 골반 옆벽 근처. ovarian ligament(자궁과 연결), suspensory ligament(골반벽과 연결, 난소 혈관이 지남), broad ligament(자궁과 난관, 난소를 덮는 복막 주름)로 매달려 있다.</li>
<li><b>Vagina</b>: 자궁경부에서 바깥으로.</li></ul>`},
 {q:'한 달 동안 난소 안에서는 무엇이 자라고, 터지고, 무엇이 남을까?',
  hint:'FSH가 키우고, LH가 갑자기 많아지면 터진다. 터진 자리는 노란 몸이 된다.',
  title:'난소 주기',
  body:`<ol><li><b>Follicular phase</b>(대략 1~14일, 길이가 사람마다 가장 많이 다름): <b>FSH</b>가 여러 난포(follicle)를 키운다. 그중 하나가 <b>dominant (vesicular, Graafian) follicle</b>로 가장 커지고 나머지는 퇴화. 자라는 난포가 <b>estrogen</b>을 많이 만든다.</li>
<li><b>Ovulation</b>(28일 주기라면 대략 14일): estrogen이 충분히 높아지면 음성이 아니라 <b>양성 되먹임</b>으로 <b>LH surge</b> → 성숙 난포가 터져 난자(secondary oocyte)가 나온다.</li>
<li><b>Luteal phase</b>(약 14일로 비교적 일정): 터진 난포 자리가 <b>corpus luteum</b>(황체)이 되어 <b>progesterone</b>과 estrogen을 만든다. 임신이 안 되면 약 10~14일 뒤 퇴화해 흰 흉터(corpus albicans)가 된다. 임신하면 배아의 <b>hCG</b>가 황체를 유지한다(15단원).</li></ol>
<p>뇌의 조절: 시상하부 GnRH → anterior pituitary FSH, LH(1단원의 축과 같은 구조).</p>`},
 {q:'자궁내막은 왜 주기마다 두꺼워졌다 떨어질까? 난소 주기와 어떻게 맞물릴까?',
  hint:'estrogen은 짓고, progesterone은 가구를 들이고 유지한다. 둘 다 끊기면 무너진다.',
  title:'자궁 주기와 호르몬',
  body:`<div class="tbl"><table><tr><th>자궁 주기</th><th>대략의 날</th><th>맞물리는 난소 주기</th><th>주된 호르몬</th><th>내막</th></tr>
<tr><td><b>Menstrual phase</b></td><td>1~5</td><td>난포기 초</td><td>estrogen·progesterone 낮음</td><td>functional layer가 떨어져 나감(월경)</td></tr>
<tr><td><b>Proliferative phase</b></td><td>6~14</td><td>난포기 후반 ~ 배란</td><td><b>estrogen</b> ↑</td><td>functional layer가 다시 자라 두꺼워짐</td></tr>
<tr><td><b>Secretory phase</b></td><td>15~28</td><td>황체기</td><td><b>progesterone</b> ↑ (+ estrogen)</td><td>샘이 분비물을 내고 혈관이 늘어 착상 준비</td></tr></table></div>
<p>황체가 퇴화해 progesterone이 떨어지면 내막의 나선동맥이 수축하고 functional layer가 떨어져 다시 월경이 시작된다. 날짜는 28일 주기를 예로 든 것이며 사람마다 다르다.</p>`},
 {q:'정자는 어디서 만들어져 어떤 길로 몸 밖에 나갈까? 고환은 왜 몸 밖 주머니에 있을까?',
  hint:'만드는 곳, 익히는 곳, 운반하는 관. 정자는 체온보다 조금 낮은 온도를 좋아한다.',
  title:'남성 생식기',
  body:`<ul><li><b>Testes</b>: <b>scrotum</b> 안. 체온보다 약 3°C 낮게 유지되어야 정자가 잘 만들어진다. 질긴 막 tunica albuginea로 싸여 있고, 그 바깥을 복막에서 내려온 두 겹 막 <b>tunica vaginalis</b>가 감싼다(사이에 액체가 고이면 hydrocele).</li>
<li>고환 안: <b>seminiferous tubules</b>에서 정자 생성(spermatogenesis). <b>Sustentocytes (Sertoli cells)</b>가 정자를 돌보고, 관 사이의 <b>interstitial (Leydig) cells</b>가 <b>testosterone</b>을 만든다. FSH(→ Sertoli), LH(→ Leydig)가 조절.</li>
<li>정자의 길: seminiferous tubules → rete testis → <b>epididymis</b>(고환 뒤위쪽, 정자가 성숙하고 저장됨) → <b>ductus (vas) deferens</b>(spermatic cord 안에 혈관과 함께 서혜관을 지나 골반으로) → <b>seminal vesicle</b>의 관과 합쳐 ejaculatory duct → <b>prostate</b> 안을 지나 → urethra.</li>
<li>부속샘: seminal vesicles(정액의 대부분, fructose), <b>prostate</b>(방광 아래에서 요도를 감쌈. 커지면 소변 길을 누른다, 12단원), bulbo-urethral glands.</li></ul>`}
],
solve:`<ol>
<li><b>구조</b>: 자궁은 방광 뒤, 직장 앞에서 대개 앞으로 기울어 있다. 벽은 perimetrium – myometrium – endometrium이며, endometrium의 functional layer가 매달 변한다. 난관이 자궁 위 양옆에서 난소 쪽으로 뻗고, 난소는 인대로 자궁과 골반벽에 매달려 있다.</li>
<li><b>첫 영상(얇은 한 줄, 작은 난포 여러 개)</b>: 월경 직후 ~ 이른 난포기. functional layer가 막 떨어진 상태이고 FSH가 여러 난포를 키우기 시작했다.</li>
<li><b>두 번째(세 줄로 두꺼워진 내막, 큰 난포 하나)</b>: 배란 무렵 늦은 난포기. dominant follicle이 estrogen을 많이 만들어 내막이 증식기(proliferative)로 두꺼워졌다. 곧 LH surge로 배란한다.</li>
<li><b>세 번째(쪼그라든 자리, 더 두껍고 밝은 내막)</b>: 배란 뒤 황체기. 터진 난포 자리가 corpus luteum이 되어 progesterone을 만들고, 내막은 분비기(secretory)로 바뀌었다. 영상에서 각 시기가 어떻게 보이는지에 대한 세부 묘사와 두께 기준은 지침으로 확인한다 (확인 필요).</li>
<li><b>남성</b>: 정자는 seminiferous tubules에서 만들어져 epididymis에서 성숙하고, ductus deferens → ejaculatory duct → 전립선 안의 urethra로 나간다. Leydig cells가 testosterone을 만든다.</li>
</ol>`,
sono:`<p>골반 초음파는 배 위(transabdominal, 방광을 채움)와 질 안(transvaginal, 방광을 비움)의 두 방법이 있고, 어느 쪽을 쓸지는 기관과 의뢰 목적에 따릅니다 (확인 필요). 그래서 LMP와 주기 정보가 판독의 출발점이 됩니다. 남성 음낭 초음파는 고환, 부고환, 혈류를 봅니다.</p>`,
quiz:[
 {q:'매달 떨어져 나가는 자궁벽의 층은?',o:['Perimetrium','Myometrium','Endometrium functional layer','Endometrium basal layer'],a:2,e:'basal layer는 남아서 다음 functional layer를 만든다.'},
 {q:'배란을 직접 일으키는 것은?',o:['FSH 감소','LH surge','Progesterone 상승','hCG'],a:1,e:'높은 estrogen의 양성 되먹임으로 LH가 급증한다.'},
 {q:'황체(corpus luteum)가 주로 만드는 호르몬은?',o:['FSH','Progesterone','Testosterone','Oxytocin'],a:1,e:'progesterone(+ estrogen)으로 분비기 내막을 유지한다.'},
 {q:'정상적인 수정이 주로 일어나는 곳은?',o:['자궁 몸통','난관 팽대부(ampulla)','난소','자궁경부'],a:1,e:'난관의 가장 넓은 부분.'},
 {q:'Testosterone을 만드는 세포는?',o:['Sertoli cells','Leydig (interstitial) cells','Spermatids','Epididymis 상피'],a:1,e:'LH 자극으로 Leydig cells가 만든다.'}
],
terms:[['자궁저 / 자궁체 / 자궁경부','fundus / body / cervix',''],['자궁외막 / 자궁근층 / 자궁내막','perimetrium / myometrium / endometrium',''],['직장자궁오목','rectouterine pouch',''],['난관 / 난관채','uterine tube / fimbriae',''],['난소 / 난포','ovary / follicle',''],['배란 / 황체','ovulation / corpus luteum',''],['난포자극호르몬 / 황체형성호르몬','FSH / LH',''],['증식기 / 분비기','proliferative / secretory phase',''],['마지막 월경 시작일','last menstrual period (LMP)',''],['고환 / 음낭 / 부고환','testis / scrotum / epididymis',''],['세정관 / 정관','seminiferous tubule / ductus deferens',''],['전립선 / 정낭','prostate / seminal vesicle','']],
check:['주기별 자궁내막 두께·모양 기준 (확인 필요)','경복부/경질 골반 초음파 선택 기준 (확인 필요)']
},

/* ---------------- 15 ---------------- */
{
id:'u15', no:15, title:'임신과 태아 순환 (확장)', en:'Pregnancy & Fetal Circulation', topic:'Reproductive system (확장: 교과서 임신·발생 장, 분반에 따라 다룸)',
problem:{
 title:'태아 심장에는 왜 구멍이 있어도 괜찮을까',
 scene:`<p>임신 20주 정밀 초음파. 태아 심장의 네 방을 보던 선배가 심방 사이 벽의 <b>열린 문(foramen ovale)</b>을 가리킵니다. "어른이라면 문제지만 태아에게는 꼭 필요한 구멍이야." 탯줄을 가로로 자르자 혈관 세 개가 보입니다.</p><p>산모는 <b>O형 Rh−</b>이고 둘째 아이입니다. 의사가 임신 중 주사(anti-D 면역글로불린) 이야기를 합니다.</p>`,
 mission:'수정란이 어디서 생겨 어디에 착상하는지, 그리고 임신 초기에 황체를 유지하는 호르몬을 말하라. 탯줄의 세 혈관에 무엇이 흐르는지와, 태아 순환의 세 지름길(ductus venosus, foramen ovale, ductus arteriosus)이 왜 필요한지 설명하라. Rh− 산모의 둘째 아이에게 문제가 생길 수 있는 이유도 설명하라.'
},
guess:'힌트: 태아는 폐로 숨을 쉬지 않는다. 그렇다면 산소는 어디서 오고, 폐로 가는 피는 어떻게 될까? 2단원의 Rh 항체는 언제 생겼을까?',
tools:[
 ['수정과 착상 (fertilization & implantation)','난관에서 자궁내막까지.'],
 ['태반과 임신 호르몬 (placenta & hormones)','hCG, progesterone, 탯줄.'],
 ['태아 순환 (fetal circulation)','세 지름길과 출생 후 변화.'],
 ['Rh 부적합 (Rh incompatibility)','첫째와 둘째가 다른 이유.']
],
steps:[
 {q:'정자와 난자는 어디서 만날까? 수정란은 며칠 동안 어디로 이동해 어디에 자리 잡을까?',
  hint:'14단원의 난관 팽대부. 굴러 내려가며 분열하고, 분비기 내막에 파고든다.',
  title:'수정과 착상',
  body:`<ul><li><b>Fertilization</b>: 보통 난관의 ampulla에서. 수정된 세포가 <b>zygote</b>.</li>
<li>난관을 따라 내려가며 분열(cleavage) → morula → 약 일주일 무렵 자궁에 도착해 속이 빈 <b>blastocyst</b>가 된다. 바깥 세포층 <b>trophoblast</b>(나중에 태반의 태아 쪽), 안쪽 세포 덩어리 inner cell mass(배아).</li>
<li><b>Implantation</b>: blastocyst가 분비기 자궁내막에 파고든다. 보통 자궁 몸통 위쪽. 자궁 밖(대부분 난관)에 착상하면 <b>ectopic pregnancy</b>로 위험하다.</li>
<li>배아(embryo)는 대략 8주까지, 그 뒤로 태아(fetus). 임신 주수는 보통 수정일이 아니라 <b>LMP</b>부터 센다.</li></ul>`},
 {q:'임신하면 왜 월경이 멈출까? 태반은 무엇을 하고, 탯줄 혈관 세 개에는 무엇이 흐를까?',
  hint:'황체가 계속 살아 있어야 내막이 유지된다. 탯줄에서 "동맥"은 태아의 심장에서 나가는 쪽이다.',
  title:'태반과 임신 호르몬',
  body:`<ul><li>trophoblast가 <b>hCG</b>(human chorionic gonadotropin)를 만들어 <b>corpus luteum</b>을 유지 → progesterone과 estrogen이 계속 나와 내막이 떨어지지 않는다 → 월경이 멈춘다. 임신 검사는 hCG를 잰다.</li>
<li>약 2~3개월 뒤에는 <b>placenta</b>가 progesterone과 estrogen 생산을 넘겨받는다.</li>
<li>태반: 태아 쪽 chorionic villi가 엄마 피가 고인 공간에 잠겨 있다. 두 혈액은 섞이지 않고 막을 사이에 두고 산소, 영양소, 노폐물, 일부 항체(IgG)를 주고받는다.</li>
<li><b>Umbilical cord</b>: 보통 혈관 3개.<br>– <b>umbilical vein 1개</b>: 태반 → 태아. 산소와 영양이 <b>많은</b> 피.<br>– <b>umbilical arteries 2개</b>: 태아 → 태반. 산소가 <b>적은</b> 피와 노폐물. (4단원: 동맥은 심장에서 나가는 혈관)</li></ul>`},
 {q:'태아의 폐는 접혀 있고 물로 차 있다. 산소가 많은 탯줄정맥의 피가 폐를 거치지 않고 온몸으로 가려면 어떤 지름길이 필요할까?',
  hint:'간을 건너뛰는 길, 오른심방에서 왼심방으로 건너는 문, 폐동맥에서 대동맥으로 건너는 관.',
  title:'태아 순환',
  body:`<ol><li><b>Ductus venosus</b>: umbilical vein의 피 상당 부분이 간을 건너뛰고 IVC로 간다.</li>
<li><b>Foramen ovale</b>: IVC로 들어온 산소가 많은 피가 RA에서 심방중격의 구멍을 지나 곧장 <b>LA</b>로 → LV → aorta → 뇌와 심장 쪽으로 먼저 간다. 태아의 폐는 저항이 커서 오른쪽 압력이 왼쪽보다 높아 이 방향으로 흐른다.</li>
<li><b>Ductus arteriosus</b>: RV로 간 피도 대부분 폐로 가지 않고 이 관을 통해 <b>pulmonary trunk → aorta</b>로 건너간다.</li></ol>
<p><b>출생 후</b>: 첫 숨에 폐가 펴져 폐 저항이 크게 떨어지고, 폐에서 돌아오는 피로 LA 압력이 RA보다 높아져 foramen ovale의 덮개가 닫힌다 → 흔적이 <b>fossa ovalis</b>(4단원). ductus arteriosus는 수축해 닫혀 <b>ligamentum arteriosum</b>, ductus venosus는 ligamentum venosum, umbilical vein은 ligamentum teres(간의 round ligament)가 된다. 닫히지 않고 남으면 patent ductus arteriosus 같은 선천 이상이 된다.</p>`},
 {q:'Rh− 엄마의 첫째 아이는 보통 괜찮은데 둘째 Rh+ 아이에게 문제가 생길 수 있다. 무엇이 달라졌을까?',
  hint:'anti-D는 미리 있지 않고 노출된 뒤에 생긴다. 출산 때 아기 피가 엄마에게 섞일 수 있다. IgG는 태반을 지난다.',
  title:'Rh 부적합',
  body:`<ul><li>Rh− 엄마가 Rh+ 태아를 가지면, 주로 <b>출산</b>(또는 유산, 출혈, 일부 시술) 때 태아의 Rh+ 적혈구가 엄마 혈액에 들어갈 수 있다.</li>
<li>엄마 몸은 이를 외부 항원으로 보고 <b>anti-D 항체</b>를 만들고 <b>memory cells</b>를 남긴다(8단원). 첫째는 이미 태어난 뒤라 대개 영향이 적다.</li>
<li>다음 임신에서 태아가 또 Rh+이면, 엄마의 anti-D(<b>IgG</b>, 태반 통과)가 태아의 적혈구를 공격해 부순다 → 태아 빈혈, bilirubin 증가(2단원): <b>hemolytic disease of the fetus and newborn</b>.</li>
<li>예방: Rh− 엄마에게 정해진 시기에 <b>anti-D 면역글로불린</b>(RhoGAM 등)을 주어, 엄마 면역계가 태아 적혈구를 기억하기 전에 없앤다. 투여 시기와 대상은 산과 지침을 따른다 (확인 필요).</li>
<li>ABO 부적합도 있을 수 있지만 대개 가볍다고 알려져 있다.</li></ul>`}
],
solve:`<ol>
<li><b>수정과 착상</b>: 보통 난관 ampulla에서 수정 → 분열하며 내려가 blastocyst가 되어 분비기 자궁내막(보통 몸통 위쪽)에 착상한다. trophoblast의 hCG가 황체를 유지해 progesterone이 계속 나오고 월경이 멈춘다. 나중에는 태반이 호르몬을 넘겨받는다.</li>
<li><b>탯줄 세 혈관</b>: umbilical vein 1개(태반 → 태아, 산소 많음), umbilical arteries 2개(태아 → 태반, 산소 적음).</li>
<li><b>세 지름길</b>: 태아는 태반에서 산소를 받고 폐는 아직 일하지 않아 저항이 크다. 그래서 ductus venosus(간 건너뛰기), foramen ovale(RA → LA), ductus arteriosus(폐동맥 → 대동맥)로 산소가 많은 피를 폐를 거치지 않고 온몸에 보낸다. 태아 심장의 foramen ovale이 "필요한 구멍"인 이유다. 출생 후 첫 숨으로 압력이 바뀌어 닫힌다.</li>
<li><b>Rh− 산모의 둘째</b>: 첫 출산 때 Rh+ 태아 적혈구에 노출되어 anti-D 항체와 기억세포가 생겼을 수 있다. 둘째가 Rh+이면 태반을 지나는 IgG anti-D가 태아 적혈구를 부술 수 있다. 그래서 anti-D 면역글로불린으로 예방한다. 판단과 처치는 의사의 몫이다.</li>
</ol>`,
sono:`<p>산과 초음파에서는 착상 위치(자궁 안인지), 태아 심장의 네 방, 탯줄 혈관 수, 태반 위치 등을 봅니다. 태아 빈혈을 평가하는 Doppler 측정도 있는데, 구체적 방법과 기준은 산과 지침의 영역입니다 (확인 필요). 이 단원은 BIOL 2402 강의계획서의 주제 목록에 따로 나오지 않는 교과서 임신·발생 장의 내용으로, 분반에 따라 다루지 않을 수 있습니다.</p>`,
quiz:[
 {q:'임신 초기에 corpus luteum을 유지하는 호르몬은?',o:['FSH','LH','hCG','Oxytocin'],a:2,e:'trophoblast가 만드는 hCG.'},
 {q:'탯줄에서 산소가 많은 피가 흐르는 혈관은?',o:['Umbilical arteries','Umbilical vein','Ductus arteriosus','Pulmonary artery'],a:1,e:'태반 → 태아로 오는 정맥 1개.'},
 {q:'Foramen ovale이 연결하는 곳은?',o:['RV와 LV','RA와 LA','폐동맥과 대동맥','탯줄정맥과 IVC'],a:1,e:'심방중격의 구멍. 출생 후 fossa ovalis가 된다.'},
 {q:'Ductus arteriosus가 닫힌 흔적은?',o:['Fossa ovalis','Ligamentum arteriosum','Ligamentum teres','Ligamentum venosum'],a:1,e:'폐동맥과 대동맥 사이의 인대.'},
 {q:'Rh 부적합에서 태반을 통과해 태아 적혈구를 공격하는 항체는?',o:['IgM','IgG','IgA','IgE'],a:1,e:'IgG만 태반을 통과한다.'}
],
terms:[['수정 / 수정란','fertilization / zygote',''],['배반포 / 영양막','blastocyst / trophoblast',''],['착상','implantation',''],['자궁외임신','ectopic pregnancy',''],['인간융모성생식샘자극호르몬','hCG',''],['태반 / 탯줄','placenta / umbilical cord',''],['탯줄정맥 / 탯줄동맥','umbilical vein / umbilical arteries',''],['정맥관 / 난원공 / 동맥관','ductus venosus / foramen ovale / ductus arteriosus',''],['난원와 / 동맥관인대','fossa ovalis / ligamentum arteriosum',''],['태아 및 신생아 용혈성 질환','hemolytic disease of the fetus and newborn',''],['항D 면역글로불린','anti-D immune globulin','']],
check:['anti-D 면역글로불린 투여 시기와 대상 (확인 필요)','태아 빈혈 Doppler 평가 기준 (확인 필요)','이 단원이 해당 학기 BIOL 2402 범위에 포함되는지 (확인 필요)']
}
);
