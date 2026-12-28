window.UNITS = window.UNITS || [];
window.UNITS.push(
/* ---------------- 1 ---------------- */
{
id:'u01', no:1, title:'내분비계: 목의 샘과 되먹임', en:'Endocrine System', topic:'Endocrine system',
problem:{
 title:'"TSH는 낮은데 T4는 높아요. 목 초음파 부탁해요"',
 scene:`<p>40대 환자가 목 앞이 붓고 가슴이 두근거리며 살이 빠진다고 합니다. 의뢰서에는 <b>"Thyroid US. TSH low, free T4 high. Calcium also elevated."</b>라고 적혀 있습니다.</p><p>선배가 말합니다. "갑상선 양쪽 엽이랑 협부(isthmus) 다 보고, 갑상선 <b>뒤쪽</b>도 꼭 훑어. 칼슘이 높다잖아."</p>`,
 mission:'갑상선이 목의 어디에 무엇과 이웃해 있는지 말하고, "TSH 낮음 + T4 높음"이 어느 쪽 문제를 가리키는지 되먹임으로 설명하라. 그리고 칼슘이 높을 때 왜 갑상선 뒤쪽을 보라고 했는지 설명하라.'
},
guess:'힌트: TSH는 누가 만들고 누구에게 명령할까? 명령을 받은 쪽이 너무 많이 만들면 명령하는 쪽은 어떻게 반응할까? 혈중 칼슘을 올리는 호르몬은 어디서 나올까?',
tools:[
 ['호르몬과 수용체 (hormones & receptors)','혈액을 타고 온몸에 가는 호르몬이 왜 특정 세포에만 작용하는지.'],
 ['시상하부–뇌하수체 축과 음성 되먹임 (HPA axes, negative feedback)','TSH와 T4가 왜 반대로 움직이는지 읽는 도구.'],
 ['갑상선과 부갑상선 (thyroid & parathyroid)','위치, 이웃 구조, 칼슘 조절.'],
 ['부신과 췌장 섬 (adrenal glands & pancreatic islets)','신장 위의 샘과 혈당을 조절하는 세포. 복부 초음파에서 다시 만난다.']
],
steps:[
 {q:'호르몬은 혈액을 타고 온몸에 퍼진다. 그런데 TSH는 왜 갑상선에만 작용할까?',
  hint:'열쇠와 자물쇠. 자물쇠가 세포막 바깥에 있을 수도, 세포 안에 있을 수도 있다.',
  title:'호르몬과 수용체',
  body:`<p>호르몬은 <b>표적 세포(target cell)</b>에 맞는 <b>수용체(receptor)</b>가 있을 때만 작용합니다. TSH 수용체는 갑상선 여포세포에 있으므로 TSH는 갑상선에만 일을 시킵니다.</p>
<div class="tbl"><table><tr><th></th><th>수용성 호르몬 (amino acid–based)</th><th>지용성 호르몬 (steroid, thyroid hormone)</th></tr>
<tr><td>예</td><td>대부분의 펩타이드·단백질 호르몬(TSH, insulin, ADH), epinephrine</td><td>cortisol, aldosterone, estrogen, testosterone, T3/T4</td></tr>
<tr><td>수용체 위치</td><td>세포막 표면</td><td>세포 안(세포질 또는 핵)</td></tr>
<tr><td>작용 방식</td><td>G protein → <b>second messenger</b>(예: cAMP)로 신호 증폭</td><td>호르몬–수용체 복합체가 DNA에 붙어 <b>유전자 전사</b>를 바꿈</td></tr>
<tr><td>속도</td><td>빠름</td><td>느리지만 오래감</td></tr></table></div>
<p>갑상선 호르몬(T3, T4)은 아미노산(tyrosine)에서 만들어지지만 지용성이어서 세포 안 수용체에 붙는 쪽으로 분류합니다.</p>`},
 {q:'TSH가 낮은데 T4가 높다. 갑상선이 고장 난 걸까, 뇌하수체가 고장 난 걸까?',
  hint:'보일러(갑상선)가 너무 뜨거우면 온도조절기(뇌하수체)는 신호를 줄인다.',
  title:'시상하부–뇌하수체 축과 음성 되먹임',
  body:`<p><b>Hypothalamus</b> → TRH → <b>anterior pituitary</b> → TSH → <b>thyroid</b> → T4, T3. 혈중 T3/T4가 높으면 시상하부와 뇌하수체가 TRH와 TSH 분비를 줄입니다. 이것이 <b>음성 되먹임(negative feedback)</b>입니다.</p>
<ul><li><b>T4 높음 + TSH 낮음</b>: 갑상선이 스스로 너무 많이 만들고, 뇌하수체는 정상적으로 브레이크를 밟는 중 → 문제는 갑상선 쪽(primary hyperthyroidism)에 있을 가능성.</li>
<li><b>T4 높음 + TSH 높음</b>: 명령 자체가 과한 경우 → 뇌하수체 쪽 문제를 생각.</li></ul>
<p>뇌하수체(pituitary)는 두 부분입니다.</p>
<ul><li><b>Anterior pituitary</b>(샘조직): GH, TSH, ACTH, FSH, LH, PRL. 시상하부의 releasing/inhibiting hormone이 <b>hypophyseal portal system</b>(문맥계)을 통해 내려와 조절한다.</li>
<li><b>Posterior pituitary</b>(신경조직): <b>ADH</b>(물 재흡수, 13단원)와 <b>oxytocin</b>(자궁 수축, 젖 분출). 시상하부 뉴런이 만들어 축삭으로 내려보내 저장했다가 내보낸다.</li></ul>`},
 {q:'갑상선은 목의 어디에 있고, 그 옆과 뒤에는 무엇이 있을까? 혈중 칼슘을 올리는 호르몬은 어디서 나올까?',
  hint:'나비 모양 샘이 기관(trachea) 앞을 감싸고 있다. 그 뒷면에 쌀알만 한 샘들이 붙어 있다.',
  title:'갑상선과 부갑상선',
  body:`<p><b>Thyroid gland</b>: 후두 아래, 기관 앞에 있는 나비 모양 샘. <b>right lobe, left lobe</b>와 이 둘을 잇는 <b>isthmus</b>(협부).</p>
<ul><li>이웃: 앞쪽은 띠근육(strap muscles), 앞가쪽은 sternocleidomastoid, <b>가쪽은 common carotid artery와 internal jugular vein</b>, 안쪽은 trachea, 뒤쪽에는 esophagus(보통 왼쪽으로 치우침).</li>
<li>조직: 수많은 <b>follicle</b>. 여포세포가 <b>thyroglobulin</b>을 만들어 여포 안 <b>colloid</b>에 저장하고, 요오드(iodine)를 붙여 T4, T3를 만든다. T3, T4는 거의 모든 세포의 대사율과 열 생산을 높인다. 그래서 과다하면 두근거림, 체중 감소, 더위를 탄다.</li>
<li>여포 사이 <b>parafollicular (C) cells</b>: <b>calcitonin</b>(혈중 칼슘을 낮추는 쪽, 성인에서 역할은 작다).</li></ul>
<p><b>Parathyroid glands</b>: 갑상선 <b>뒷면</b>에 보통 4개(개수와 위치는 사람마다 다름). <b>PTH</b>(parathyroid hormone)가 혈중 Ca²⁺을 올린다.</p>
<ul><li>뼈: osteoclast 활동 ↑ → 뼈에서 칼슘 방출</li><li>신장: 칼슘 재흡수 ↑, 비타민 D를 활성형(calcitriol)으로</li><li>장: 활성 비타민 D를 통해 칼슘 흡수 ↑</li></ul>`},
 {q:'신장 위에 얹힌 샘은 겉과 속이 서로 다른 호르몬을 만든다고 한다. 무엇일까? 혈당을 내리는 호르몬은 어디서 나올까?',
  hint:'겉껍질은 "소금, 당, 성", 속은 "싸우거나 도망가기".',
  title:'부신과 췌장 섬',
  body:`<p><b>Adrenal (suprarenal) glands</b>: 양쪽 신장 위안쪽. 오른쪽 부신은 IVC 뒤쪽 가까이 있다.</p>
<div class="tbl"><table><tr><th>부위</th><th>층</th><th>호르몬</th><th>기억</th></tr>
<tr><td rowspan="3">Cortex</td><td>zona glomerulosa</td><td>mineralocorticoid(<b>aldosterone</b>): Na⁺ 재흡수, K⁺ 배출</td><td>salt</td></tr>
<tr><td>zona fasciculata</td><td>glucocorticoid(<b>cortisol</b>): 혈당 ↑, 스트레스 대응, 염증 억제</td><td>sugar</td></tr>
<tr><td>zona reticularis</td><td>gonadocorticoid(약한 androgen)</td><td>sex</td></tr>
<tr><td>Medulla</td><td></td><td><b>epinephrine, norepinephrine</b>: 교감신경 반응</td><td>fight or flight</td></tr></table></div>
<p><b>Pancreatic islets (islets of Langerhans)</b>: 췌장 안의 내분비 세포 무리.</p>
<ul><li><b>alpha cells → glucagon</b>: 혈당 ↑ (간의 glycogen 분해)</li><li><b>beta cells → insulin</b>: 혈당 ↓ (세포의 포도당 흡수)</li><li>delta cells → somatostatin</li></ul>
<p>췌장의 대부분(acinar cells)은 소화효소를 만드는 외분비샘입니다(11단원).</p>`}
],
solve:`<ol>
<li><b>위치</b>: 갑상선은 기관 앞을 감싸는 두 엽과 협부. 가쪽에 common carotid artery와 internal jugular vein이 있어 가로 영상에서 갑상선 엽 옆의 둥근 혈관이 이웃 표지가 된다. 안쪽은 기관, 뒤쪽에 식도가 있다.</li>
<li><b>TSH 낮음 + T4 높음</b>: T4가 많으니 음성 되먹임으로 뇌하수체가 TSH를 줄인 상태다. 명령(TSH)이 적은데도 T4가 많으니 갑상선 쪽이 스스로 과하게 만드는 상황을 먼저 생각한다. 그래서 갑상선 자체를 본다.</li>
<li><b>칼슘 높음</b>: 혈중 칼슘을 올리는 PTH는 갑상선 뒷면의 부갑상선에서 나온다. 부갑상선이 커져 PTH가 많아졌을 가능성 때문에 갑상선 뒤쪽을 훑으라고 한 것이다. 무엇이 보이는지에 대한 판단은 판독의의 몫이다.</li>
</ol>`,
sono:`<p>갑상선 초음파는 보통 환자가 누워 목을 뒤로 젖힌 자세에서 고주파 선형(linear) 프로브로 가로·세로 영상을 찍습니다. 정상 부갑상선은 아주 작아 보통 잘 보이지 않는다고 알려져 있습니다 (확인 필요). 부신과 췌장은 복부 초음파에서 신장, IVC, 비장정맥(splenic vein) 같은 이웃 구조로 찾게 됩니다.</p>`,
quiz:[
 {q:'TSH를 분비하는 곳은?',o:['Hypothalamus','Anterior pituitary','Posterior pituitary','Thyroid'],a:1,e:'시상하부의 TRH가 anterior pituitary를 자극해 TSH를 낸다.'},
 {q:'ADH와 oxytocin에 대한 설명으로 옳은 것은?',o:['Anterior pituitary가 만든다','시상하부가 만들고 posterior pituitary에서 분비된다','갑상선이 만든다','부신 수질이 만든다'],a:1,e:'시상하부 뉴런이 만들어 축삭으로 posterior pituitary에 저장했다가 분비한다.'},
 {q:'혈중 칼슘을 올리는 호르몬과 그 분비샘의 짝은?',o:['Calcitonin – thyroid C cells','PTH – parathyroid','Insulin – beta cells','Aldosterone – adrenal medulla'],a:1,e:'PTH가 뼈, 신장, (비타민 D를 통해) 장에 작용해 혈중 칼슘을 올린다.'},
 {q:'Cortisol을 분비하는 층은?',o:['Zona glomerulosa','Zona fasciculata','Zona reticularis','Adrenal medulla'],a:1,e:'Salt(glomerulosa) – sugar(fasciculata) – sex(reticularis).'},
 {q:'Steroid 호르몬의 작용 방식으로 옳은 것은?',o:['세포막 수용체에 붙어 cAMP를 만든다','세포 안 수용체에 붙어 유전자 전사를 바꾼다','이온 채널만 연다','표적 세포 없이 작용한다'],a:1,e:'지용성이라 세포막을 통과해 세포 안 수용체와 결합한다.'}
],
terms:[['표적 세포 / 수용체','target cell / receptor',''],['음성 되먹임','negative feedback',''],['뇌하수체 전엽 / 후엽','anterior / posterior pituitary',''],['갑상선 / 협부','thyroid gland / isthmus',''],['여포 / 콜로이드','follicle / colloid',''],['부갑상선 호르몬','parathyroid hormone (PTH)',''],['칼시토닌','calcitonin',''],['부신 피질 / 수질','adrenal cortex / medulla',''],['알도스테론 / 코르티솔','aldosterone / cortisol',''],['췌장 섬','pancreatic islets','alpha: glucagon, beta: insulin']],
check:['갑상선 초음파 자세와 프로브 선택은 실습 기관 프로토콜로 (확인 필요)','정상 부갑상선이 초음파에서 보이는 정도 (확인 필요)']
},

/* ---------------- 2 ---------------- */
{
id:'u02', no:2, title:'혈액: 성분과 적혈구', en:'Blood: Composition & RBCs', topic:'Blood',
problem:{
 title:'창백한 환자, Hct 25%, "비장 길이 재 주세요"',
 scene:`<p>숨이 차고 창백한 환자가 왔습니다. 검사 결과지에는 <b>Hct 25%</b>, 그리고 <b>bilirubin 상승</b>이 적혀 있습니다. 의사는 복부 초음파에서 <b>비장(spleen) 크기</b>와 <b>담낭</b>을 봐 달라고 합니다. 혹시 수혈이 필요할 수도 있다고 합니다.</p><p>옆에는 원심분리한 혈액 튜브가 세 층으로 나뉘어 있습니다.</p>`,
 mission:'원심분리 튜브의 세 층이 무엇인지와 Hct의 뜻을 설명하라. 적혈구가 줄어드는 세 가지 길을 말하고, 그중 어떤 경우에 비장이 커지고 bilirubin이 오르는지 설명하라. 마지막으로 이 환자가 O형 Rh+라면 어떤 혈액형의 적혈구를 받을 수 있는지 말하라.'
},
guess:'힌트: 적혈구는 어디서 태어나 몇 달 살고 어디서 죽을까? 적혈구가 부서지면 헤모글로빈은 무엇으로 바뀔까?',
tools:[
 ['혈액의 구성 (blood composition)','혈장, buffy coat, 적혈구. Hct 읽기.'],
 ['적혈구와 헤모글로빈 (RBC & hemoglobin)','모양과 산소 운반.'],
 ['적혈구의 생성과 파괴 (erythropoiesis & destruction)','EPO, 골수, 비장, bilirubin.'],
 ['혈액형과 수혈 (ABO & Rh)','누가 누구에게 줄 수 있나.']
],
steps:[
 {q:'혈액을 원심분리하면 세 층으로 나뉜다. 가장 무거운 것은 무엇이고, 가장 위의 노란 액체는 무엇일까?',
  hint:'세포는 가라앉고 액체는 뜬다. 가운데 얇은 하얀 띠가 있다.',
  title:'혈액의 구성',
  body:`<ul><li>맨 위 <b>plasma</b>(약 55%): 대부분 물. 단백질 <b>albumin</b>(가장 많음, 혈관 안에 물을 붙잡는 삼투압), <b>globulins</b>(항체 등), <b>fibrinogen</b>(응고). 영양소, 전해질, 호르몬, 노폐물도 녹아 있다. 혈장에서 응고 단백질을 뺀 것이 serum.</li>
<li>가운데 <b>buffy coat</b>(1% 미만): <b>white blood cells</b>와 <b>platelets</b>.</li>
<li>맨 아래 적혈구(<b>erythrocytes</b>, 약 45%). 전체 혈액 중 적혈구가 차지하는 비율이 <b>hematocrit (Hct)</b>. 성인 정상 범위는 대략 남성 42~52%, 여성 37~47% 정도로 교재에 나오지만 검사실마다 다르다 (확인 필요).</li></ul>
<p>백혈구 다섯 종류(많은 순): <b>neutrophils</b>(세균 탐식) &gt; <b>lymphocytes</b>(T, B 세포) &gt; <b>monocytes</b>(조직에서 macrophage가 됨) &gt; <b>eosinophils</b>(기생충, 알레르기) &gt; <b>basophils</b>(histamine). 외우는 말: "Never Let Monkeys Eat Bananas". <b>Platelets</b>는 megakaryocyte의 조각으로 지혈에 쓰인다(3단원).</p>`},
 {q:'적혈구에는 핵이 없다. 그게 왜 장점일까? 산소는 적혈구의 무엇에 실려 갈까?',
  hint:'핵과 미토콘드리아를 버리면 그 자리에 무엇을 더 채울 수 있을까? 그리고 운반하는 산소를 자기가 쓰지 않게 된다.',
  title:'적혈구와 헤모글로빈',
  body:`<ul><li>모양: 가운데가 오목한 원반(<b>biconcave disc</b>). 표면적이 넓어 가스 교환이 빠르고, 휘어져 좁은 모세혈관을 지난다.</li>
<li>핵과 미토콘드리아가 없다 → 세포 안을 <b>hemoglobin</b>으로 채우고, 산소를 소비하지 않는다(무산소 대사로 ATP를 얻음).</li>
<li><b>Hemoglobin</b>: 단백질 globin 사슬 4개 + 각 사슬에 <b>heme</b> 1개. heme 가운데 <b>철(Fe)</b> 원자 하나가 O₂ 한 분자를 묶는다 → Hb 한 분자당 O₂ 4개.</li>
<li>혈액 속 산소의 대부분(약 98.5%)은 Hb에 붙어 간다(9단원). 그래서 적혈구가 줄면(<b>anemia</b>) 조직에 산소가 덜 가서 숨차고 피곤하다.</li></ul>`},
 {q:'적혈구는 어디서 만들어지고, 몸은 언제 더 만들라고 신호를 보낼까? 늙은 적혈구는 어디서 부서지고, 헤모글로빈은 무엇이 될까?',
  hint:'신장이 산소 부족을 감지한다. 부서진 heme은 노란 색소가 된다.',
  title:'적혈구의 생성과 파괴',
  body:`<p><b>생성(erythropoiesis)</b>: <b>red bone marrow</b>에서. 혈중 산소가 부족하면 <b>신장</b>이 <b>erythropoietin (EPO)</b>을 내보내 골수를 자극한다. 재료로 철, vitamin B12, folic acid가 필요하다. 막 나온 어린 적혈구가 <b>reticulocyte</b>.</p>
<p><b>파괴</b>: 적혈구 수명은 약 <b>100~120일</b>. 늙어 딱딱해진 적혈구는 주로 <b>비장(spleen)</b>과 간의 <b>macrophage</b>가 삼킨다.</p>
<ul><li>globin → 아미노산으로 재사용</li><li>철 → transferrin에 실려 골수로, 남으면 ferritin으로 저장</li><li>heme → biliverdin → <b>bilirubin</b>(노란색) → 혈액 타고 <b>간</b> → 담즙(bile)으로 배출 → 장에서 변해 대변 색이 된다.</li></ul>
<p>bilirubin이 혈액에 쌓이면 피부와 눈 흰자가 노래진다(<b>jaundice</b>).</p>`},
 {q:'O형 Rh+ 환자에게 A형 적혈구를 주면 어떻게 될까? 이 환자가 받을 수 있는 적혈구는?',
  hint:'적혈구 표면의 항원과, 혈장 속에 미리 있는 항체를 따로 생각하자.',
  title:'혈액형과 수혈 (ABO, Rh)',
  body:`<div class="tbl"><table><tr><th>혈액형</th><th>적혈구 표면 항원</th><th>혈장 속 항체</th></tr>
<tr><td>A</td><td>A</td><td>anti-B</td></tr><tr><td>B</td><td>B</td><td>anti-A</td></tr><tr><td>AB</td><td>A, B</td><td>없음</td></tr><tr><td>O</td><td>없음</td><td>anti-A, anti-B</td></tr></table></div>
<ul><li>받는 사람의 항체가 들어온 적혈구의 항원에 붙으면 적혈구끼리 엉기고(<b>agglutination</b>) 터진다(<b>hemolysis</b>): <b>transfusion reaction</b>.</li>
<li>O형은 anti-A와 anti-B를 모두 가지므로 <b>O형 적혈구만</b> 받을 수 있다. 반대로 O형 적혈구는 항원이 없어 universal donor로 불리고, AB형은 universal recipient로 불린다.</li>
<li><b>Rh(D) 항원</b>: 있으면 Rh+, 없으면 Rh−. ABO와 달리 <b>anti-D 항체는 미리 있지 않고</b> Rh+ 혈액에 노출된 뒤에 생긴다. 그래서 Rh+ 환자는 Rh+, Rh− 모두 받을 수 있다. Rh−인 임신부와 Rh+ 태아의 문제는 15단원에서 다룬다.</li></ul>
<p>실제 수혈은 혈액형 검사와 교차시험(crossmatch)을 거쳐 결정됩니다.</p>`}
],
solve:`<ol>
<li><b>세 층</b>: 위 plasma(약 55%), 가운데 buffy coat(백혈구와 혈소판, 1% 미만), 아래 적혈구(약 45%). Hct는 전체 혈액 중 적혈구가 차지하는 비율이며, 25%는 정상 범위보다 낮다.</li>
<li><b>적혈구가 줄어드는 길</b>: ① 덜 만든다(골수 문제, 철·B12·엽산 부족, 신장 질환으로 EPO 부족) ② 많이 부순다(hemolysis) ③ 잃는다(출혈).</li>
<li><b>비장과 bilirubin</b>: 적혈구를 많이 부수는 경우, 그 일을 하는 비장이 일이 많아져 커질 수 있다. 부서진 heme이 bilirubin으로 많이 바뀌어 혈중 bilirubin이 오르고 황달이 생길 수 있다. bilirubin이 많은 담즙은 담낭에 색소성 돌이 생기는 원인이 되기도 해서 담낭도 함께 본다. 원인 판단은 의사의 몫이다.</li>
<li><b>수혈</b>: O형은 혈장에 anti-A, anti-B가 있으므로 O형 적혈구만 받는다. Rh+이므로 Rh는 +, − 모두 가능하다.</li>
</ol>`,
sono:`<p>혈관 안의 피는 초음파에서 보통 검게(anechoic) 보입니다. 비장은 왼쪽 위 갈비뼈 아래에 있어 갈비뼈 사이로 찍게 되고, 크기는 길이로 재는 경우가 많습니다. 비장 크기의 정상 기준은 기관과 교재마다 다릅니다 (확인 필요). 비장의 다른 역할은 8단원에서 다룹니다.</p>`,
quiz:[
 {q:'Hematocrit가 뜻하는 것은?',o:['혈장 속 단백질 농도','전체 혈액 중 적혈구가 차지하는 부피 비율','백혈구 수','헤모글로빈의 철 함량'],a:1,e:'원심분리했을 때 적혈구 층이 차지하는 비율.'},
 {q:'혈장 단백질 중 가장 많고 혈관 안 삼투압을 유지하는 것은?',o:['Fibrinogen','Globulin','Albumin','Hemoglobin'],a:2,e:'Albumin은 간에서 만들어지며 혈장 삼투압의 주역이다.'},
 {q:'Erythropoietin을 주로 분비하는 기관은?',o:['간','비장','신장','골수'],a:2,e:'신장이 산소 부족을 감지해 EPO를 낸다.'},
 {q:'Heme이 분해되어 간으로 가서 담즙으로 나가는 노란 색소는?',o:['Ferritin','Bilirubin','Transferrin','Globin'],a:1,e:'heme → biliverdin → bilirubin → 간 → 담즙.'},
 {q:'A형 Rh− 환자가 받을 수 있는 적혈구는?',o:['A+ 또는 O+','A− 또는 O−','AB−','B−'],a:1,e:'anti-B가 있으므로 A나 O, Rh−이므로 Rh− 혈액을 받는 것이 원칙이다.'}
],
terms:[['혈장 / 혈청','plasma / serum',''],['적혈구 용적률','hematocrit (Hct)',''],['적혈구 / 백혈구 / 혈소판','erythrocyte / leukocyte / platelet',''],['헤모글로빈','hemoglobin (Hb)',''],['조혈 / 적혈구 생성','hematopoiesis / erythropoiesis',''],['적혈구 생성 인자','erythropoietin (EPO)',''],['빈혈','anemia',''],['용혈','hemolysis',''],['빌리루빈 / 황달','bilirubin / jaundice',''],['응집','agglutination','']],
check:['Hct·Hb 정상 범위는 검사실마다 다름 (확인 필요)','비장 크기 기준값 (확인 필요)']
},

/* ---------------- 3 ---------------- */
{
id:'u03', no:3, title:'지혈과 혈전', en:'Hemostasis & Thrombosis', topic:'Blood',
problem:{
 title:'눌러도 납작해지지 않는 다리 정맥',
 scene:`<p>무릎 수술 후 일주일 동안 거의 누워 있던 환자의 왼쪽 종아리가 붓고 아픕니다. 의뢰서: <b>"LLE venous duplex, r/o DVT"</b>.</p><p>선배가 시범을 보입니다. 오른쪽 다리 대퇴정맥은 프로브로 살짝 누르자 납작하게 사라집니다. 왼쪽 오금정맥(popliteal vein)은 아무리 눌러도 동그란 모양 그대로이고, 속에 회색 덩어리가 보입니다.</p>`,
 mission:'피가 굳는 정상 과정(지혈)을 단계별로 설명하고, 이 환자에게서 왜 정맥 안에 피가 굳었을지 세 가지 요인으로 설명하라. 그리고 정상 정맥은 눌리는데 혈전이 찬 정맥은 왜 눌리지 않는지 말하라.'
},
guess:'힌트: 손가락을 베였을 때 피가 멎기까지 무슨 일이 차례로 일어날까? 그 과정이 엉뚱한 곳에서 일어나면?',
tools:[
 ['지혈의 세 단계 (hemostasis)','혈관 수축, 혈소판 마개, 응고.'],
 ['응고 연쇄 반응 (coagulation cascade)','fibrinogen이 fibrin이 되기까지.'],
 ['혈전의 정리와 제거 (clot retraction & fibrinolysis)','굳은 피는 어떻게 사라지나.'],
 ['혈전이 생기는 조건 (Virchow\'s triad)','정체, 혈관벽 손상, 과응고.']
],
steps:[
 {q:'혈관이 찢어지면 몸은 가장 먼저 무엇을 할까? 그다음 혈소판은 어디에 어떻게 달라붙을까?',
  hint:'수도관이 새면 먼저 밸브를 조이고, 구멍에 임시 마개를 끼운다.',
  title:'지혈의 세 단계',
  body:`<ol><li><b>Vascular spasm</b>: 손상된 혈관의 평활근이 수축해 피가 덜 나온다.</li>
<li><b>Platelet plug formation</b>: 정상 내피는 매끄러워 혈소판이 붙지 않는다. 손상되어 드러난 <b>collagen</b>에 혈소판이 (von Willebrand factor의 도움으로) 붙고, 활성화되어 ADP, serotonin, thromboxane A₂를 낸다 → 더 많은 혈소판을 부르는 <b>양성 되먹임</b>.</li>
<li><b>Coagulation</b>: 혈장 단백질들이 연쇄적으로 활성화되어 fibrin 그물이 마개를 단단하게 묶는다.</li></ol>`},
 {q:'혈장 속 fibrinogen은 녹아 있는 단백질이다. 이것이 어떻게 그물이 될까?',
  hint:'마지막 효소 이름은 thrombin. 그 전 단계들은 칼슘과 비타민 K가 필요하다.',
  title:'응고 연쇄 반응',
  body:`<ul><li><b>Extrinsic pathway</b>: 손상된 조직에서 나온 <b>tissue factor (factor III)</b>가 시작. 빠르다.</li>
<li><b>Intrinsic pathway</b>: 혈액 안의 인자들(혈소판, 음전하 표면)로 시작. 느리지만 증폭이 크다.</li>
<li>두 길이 <b>factor X</b>에서 만나 <b>common pathway</b>로:<br>① <b>prothrombin activator</b> 형성 → ② <b>prothrombin → thrombin</b> → ③ thrombin이 <b>fibrinogen → fibrin</b>, fibrin 가닥이 서로 엮여 그물이 되고 적혈구와 혈소판을 붙잡는다.</li>
<li><b>Ca²⁺</b>는 여러 단계에 필요하고, 간이 응고인자 일부를 만들 때 <b>vitamin K</b>가 필요하다. 그래서 간 질환이나 vitamin K 부족은 출혈 경향을 만든다.</li></ul>`},
 {q:'상처가 아물면 굳은 피는 어떻게 될까? 굳은 피가 혈관 안에서 떨어져 나가면?',
  hint:'수축해서 작아지고, 녹이는 효소가 있다. 떨어진 조각은 혈류를 타고 간다.',
  title:'혈전의 정리와 제거, 그리고 색전',
  body:`<ul><li><b>Clot retraction</b>: 혈소판의 수축 단백질이 fibrin을 당겨 덩어리가 작아지고 상처 가장자리가 가까워진다.</li>
<li><b>Fibrinolysis</b>: <b>plasminogen</b>이 tPA 등으로 활성화되어 <b>plasmin</b>이 되고, fibrin을 녹인다.</li>
<li>응고가 퍼지지 않게 막는 장치: 빠른 혈류가 인자들을 씻어 냄, 정상 내피의 매끄러움과 억제 물질, <b>heparin</b>과 antithrombin III.</li>
<li>혈관 안에 생긴 덩어리가 <b>thrombus</b>. 떨어져 혈류를 타고 가는 것이 <b>embolus</b>. 다리 깊은 정맥의 thrombus(<b>deep vein thrombosis, DVT</b>)가 떨어지면 정맥혈을 따라 우심장을 지나 <b>폐동맥</b>을 막을 수 있다(<b>pulmonary embolism</b>). 정맥 → 심장 → 폐 경로는 4, 6단원에서 다시 본다.</li></ul>`},
 {q:'정상인의 혈관 안에서는 피가 굳지 않는다. 그런데 이 환자는 왜 굳었을까?',
  hint:'흐르지 않는 물, 긁힌 관, 너무 잘 굳는 피.',
  title:'혈전이 생기는 조건 (Virchow\'s triad)',
  body:`<ol><li><b>Stasis</b>(혈류 정체): 오래 누워 있거나 비행기에 오래 앉아 있으면 종아리 근육 펌프(6단원)가 일을 안 해 정맥혈이 고인다.</li>
<li><b>Endothelial injury</b>(혈관벽 손상): 수술, 외상, 정맥 주사.</li>
<li><b>Hypercoagulability</b>(과응고 상태): 수술 후, 임신, 일부 약, 암, 유전적 소인.</li></ol>
<p>세 요인 중 하나 이상이 있으면 혈전 위험이 커진다.</p>`}
],
solve:`<ol>
<li><b>지혈</b>: 혈관 수축(vascular spasm) → 드러난 collagen에 혈소판이 붙고 서로를 부르는 혈소판 마개 → 응고 연쇄(extrinsic, intrinsic → factor X → prothrombin activator → thrombin → fibrinogen이 fibrin으로)로 그물이 마개를 묶는다. 이후 clot retraction과 fibrinolysis(plasmin)로 정리된다.</li>
<li><b>이 환자의 세 요인</b>: 일주일간 누워 있어 혈류가 정체(stasis)되고, 수술로 혈관벽 손상과 과응고 상태가 생겼을 수 있다. Virchow's triad가 모두 해당될 수 있다.</li>
<li><b>눌리느냐</b>: 정맥은 벽이 얇고 압력이 낮아 프로브로 누르면 앞뒤 벽이 맞닿아 납작해진다(6단원). 안이 굳은 덩어리로 차 있으면 그 덩어리가 벽을 받쳐 납작해지지 않는다. 혈전이 떨어지면 폐로 가는 길을 막을 수 있어 검사 중 정보는 빠르게 판독의에게 전달된다.</li>
</ol>`,
sono:`<p>하지 정맥 검사에서는 정맥을 일정 간격으로 눌러 보는 compression과 Doppler 혈류를 함께 봅니다. 구체적인 검사 순서와 간격은 기관 프로토콜을 따릅니다 (확인 필요).</p>`,
quiz:[
 {q:'혈소판이 처음 붙는 것은 손상된 혈관벽의 무엇인가?',o:['Elastin','Collagen','Fibrin','Albumin'],a:1,e:'정상 내피에 가려져 있던 collagen이 드러나면 혈소판이 붙는다.'},
 {q:'Fibrinogen을 fibrin으로 바꾸는 효소는?',o:['Plasmin','Thrombin','Prothrombin','Heparin'],a:1,e:'common pathway의 마지막 단계.'},
 {q:'Fibrin을 녹이는 효소는?',o:['Plasmin','Thrombin','Factor X','Tissue factor'],a:0,e:'plasminogen이 활성화되어 plasmin이 된다.'},
 {q:'다리 깊은 정맥의 혈전이 떨어져 나가 가장 먼저 막을 가능성이 큰 곳은?',o:['뇌동맥','관상동맥','폐동맥','신장동맥'],a:2,e:'정맥혈 → 우심방 → 우심실 → 폐동맥.'},
 {q:'Virchow\'s triad에 속하지 않는 것은?',o:['혈류 정체','혈관벽 손상','과응고 상태','혈소판 감소'],a:3,e:'혈소판 감소는 오히려 출혈 경향과 연결된다.'}
],
terms:[['지혈','hemostasis',''],['혈관 수축','vascular spasm',''],['혈소판 마개','platelet plug',''],['응고','coagulation',''],['섬유소원 / 섬유소','fibrinogen / fibrin',''],['트롬빈','thrombin',''],['섬유소 용해 / 플라스민','fibrinolysis / plasmin',''],['혈전 / 색전','thrombus / embolus',''],['심부정맥혈전증','deep vein thrombosis (DVT)',''],['폐색전증','pulmonary embolism (PE)','']],
check:['하지 정맥 compression 검사 순서·간격 (확인 필요)']
},

/* ---------------- 4 ---------------- */
{
id:'u04', no:4, title:'심장의 구조와 혈액의 길', en:'Heart Anatomy', topic:'Heart anatomy and physiology',
problem:{
 title:'심초음파 화면의 네 방에 이름 붙이기',
 scene:`<p>심초음파(echocardiography) 실습. 프로브를 왼쪽 가슴 아래 심첨부(apex) 근처에 대고 머리 쪽을 향하게 하자 화면에 <b>방 네 개</b>와 그 사이의 판막이 한꺼번에 보입니다(<b>apical four-chamber view</b>). 화면 위쪽 꼭짓점이 심첨부입니다.</p><p>선배가 묻습니다. "벽이 제일 두꺼운 방이 어느 거야? 그리고 이 심장 바깥에 검은 띠가 있으면 뭐라고 할래?"</p>`,
 mission:'화면의 네 방과 두 방실판막의 이름을 말하고, 온몸에서 돌아온 피가 네 방과 네 판막을 어떤 순서로 지나 다시 온몸으로 나가는지 설명하라. 왜 한 방의 벽이 유난히 두꺼운지, 심장 바깥의 액체가 어느 공간에 고인 것인지도 설명하라.'
},
guess:'힌트: 심장은 펌프 두 개를 붙여 놓은 것이다. 하나는 폐로, 하나는 온몸으로 보낸다. 어느 쪽이 더 힘들까?',
tools:[
 ['심장의 위치와 심막 (location & pericardium)','심장을 싸는 주머니와 그 사이 공간.'],
 ['네 개의 방과 벽 (chambers & wall)','심방, 심실, 심장벽의 세 층.'],
 ['판막 (valves)','방실판막과 반월판, 그리고 판막을 붙잡는 줄.'],
 ['혈액의 경로와 관상순환 (circuits & coronary)','폐순환, 체순환, 심장 자신의 혈관.']
],
steps:[
 {q:'심장은 가슴의 어디에 있고, 무엇에 싸여 있을까? 심장 바깥에 액체가 고인다면 어느 공간일까?',
  hint:'주먹을 바람 빠진 풍선에 밀어 넣으면 풍선이 두 겹으로 주먹을 감싼다.',
  title:'심장의 위치와 심막',
  body:`<ul><li>위치: 흉골 뒤, 두 폐 사이의 <b>mediastinum</b>. 심장의 약 2/3가 정중선 왼쪽. 아래 끝 <b>apex</b>는 왼쪽 앞 아래(대략 왼쪽 다섯째 갈비사이)를 향하고, 위쪽 넓은 <b>base</b>에서 큰 혈관이 드나든다.</li>
<li><b>Pericardium</b>: 바깥의 질긴 <b>fibrous pericardium</b> + 안쪽의 두 겹 <b>serous pericardium</b>(바깥 parietal layer, 심장 표면에 붙은 visceral layer = <b>epicardium</b>).</li>
<li>두 장막 사이 <b>pericardial cavity</b>에 소량의 장액이 있어 박동 때 마찰을 줄인다. 이 공간에 액체가 많이 고인 것이 <b>pericardial effusion</b>이고, 심장을 눌러 피를 못 채우게 되면 <b>cardiac tamponade</b>다.</li></ul>`},
 {q:'네 방 중 피를 받는 방과 내보내는 방은 무엇일까? 심장벽은 몇 겹일까?',
  hint:'"atrium"은 현관, "ventricle"은 펌프실.',
  title:'네 개의 방과 심장벽',
  body:`<ul><li><b>Atria</b>(right, left): 정맥에서 피를 받는 얇은 벽의 방. 두 심방 사이 벽이 <b>interatrial septum</b>. 여기의 오목한 곳 <b>fossa ovalis</b>는 태아 때 구멍(foramen ovale)의 흔적이다(15단원).</li>
<li><b>Ventricles</b>(right, left): 동맥으로 피를 내보내는 펌프. 사이 벽이 <b>interventricular septum</b>.</li>
<li><b>왼심실 벽이 가장 두껍다</b>: 오른심실은 가깝고 저항이 낮은 폐로만 보내지만, 왼심실은 온몸으로 보내야 해 압력이 훨씬 높다. 하는 일이 많은 근육이 두껍다.</li>
<li>심장벽 세 층: <b>epicardium</b>(바깥, visceral pericardium) – <b>myocardium</b>(심근, 가장 두꺼움) – <b>endocardium</b>(안쪽 내피, 판막도 덮음).</li></ul>`},
 {q:'펌프가 거꾸로 새지 않으려면 문이 필요하다. 심장에는 문이 몇 개이고, 심실이 세게 수축할 때 판막이 뒤집히지 않게 막는 것은 무엇일까?',
  hint:'낙하산 줄처럼 판막 끝을 심실 벽의 근육 기둥이 잡고 있다.',
  title:'판막',
  body:`<div class="tbl"><table><tr><th>판막</th><th>위치</th><th>특징</th></tr>
<tr><td><b>Tricuspid valve</b></td><td>RA → RV</td><td>판막 세 장. 방실판막(AV valve)</td></tr>
<tr><td><b>Mitral (bicuspid) valve</b></td><td>LA → LV</td><td>판막 두 장. 방실판막</td></tr>
<tr><td><b>Pulmonary valve</b></td><td>RV → pulmonary trunk</td><td>반월판(semilunar valve)</td></tr>
<tr><td><b>Aortic valve</b></td><td>LV → aorta</td><td>반월판</td></tr></table></div>
<ul><li>방실판막 끝에는 <b>chordae tendineae</b>가 붙어 있고, 이 줄은 심실 벽의 <b>papillary muscles</b>에 이어진다. 심실이 수축할 때 papillary muscle도 수축해 판막이 심방 쪽으로 뒤집히지 않게 잡는다.</li>
<li>판막은 근육이 아니라 <b>압력 차</b>로 열리고 닫힌다. 뒤쪽 압력이 크면 열리고, 앞쪽 압력이 크면 닫힌다(5단원).</li></ul>`},
 {q:'온몸에서 돌아온 정맥혈이 다시 대동맥으로 나가기까지 몇 개의 방과 판막을 지날까? 심장 근육 자신은 어디서 피를 받을까?',
  hint:'몸 → 오른쪽 → 폐 → 왼쪽 → 몸. 대동맥이 시작하자마자 가지가 나간다.',
  title:'혈액의 경로와 관상순환',
  body:`<p>SVC, IVC, coronary sinus → <b>RA</b> → tricuspid → <b>RV</b> → pulmonary valve → pulmonary trunk → pulmonary arteries → 폐 모세혈관(가스 교환) → pulmonary veins(4개) → <b>LA</b> → mitral → <b>LV</b> → aortic valve → <b>aorta</b> → 온몸.</p>
<ul><li><b>Pulmonary circuit</b>: 오른심장 → 폐 → 왼심장. 폐동맥에는 산소가 적은 피, 폐정맥에는 산소가 많은 피가 흐른다. "동맥 = 산소 많은 피"가 아니라 <b>"동맥 = 심장에서 나가는 혈관"</b>이다.</li>
<li><b>Systemic circuit</b>: 왼심장 → 온몸 → 오른심장.</li>
<li><b>Coronary circulation</b>: 대동맥판 바로 위에서 나오는 <b>right and left coronary arteries</b>. left는 <b>anterior interventricular artery</b>(LAD)와 <b>circumflex artery</b>로 갈라진다. 정맥혈은 <b>coronary sinus</b>로 모여 RA로 들어간다. 관상동맥이 막히면 그 영역의 심근이 죽는다(myocardial infarction).</li></ul>`}
],
solve:`<ol>
<li><b>네 방</b>: 심첨부가 화면 위이므로 화면 위쪽 두 방이 <b>심실</b>, 아래쪽 두 방이 <b>심방</b>이다. 심실과 심방 사이에 방실판막이 보인다: 오른쪽은 tricuspid, 왼쪽은 mitral. 좌우가 화면의 어느 쪽에 나오는지는 기관의 표시 관례를 따른다 (확인 필요).</li>
<li><b>경로</b>: 대정맥 → RA → tricuspid → RV → pulmonary valve → 폐동맥 → 폐 → 폐정맥 → LA → mitral → LV → aortic valve → aorta.</li>
<li><b>가장 두꺼운 벽</b>: 왼심실. 온몸으로 높은 압력을 만들어야 하기 때문이다. 이 영상에서는 가쪽 벽이 두꺼운 심실 쪽이 LV라는 단서가 된다.</li>
<li><b>바깥의 검은 띠</b>: 심막의 parietal layer와 visceral layer 사이, 즉 pericardial cavity에 액체가 고인 것(pericardial effusion)일 수 있다. 판단은 판독의의 몫이다.</li>
</ol>`,
sono:`<p>심초음파에서는 parasternal long axis, short axis, apical four-chamber, subcostal 같은 정해진 창(view)으로 심장을 봅니다. 각 view의 화면 방향은 학회 지침과 기관 관례를 따릅니다 (확인 필요). 응급실의 FAST 검사에도 심막 공간을 보는 subcostal view가 포함됩니다.</p>`,
quiz:[
 {q:'Pericardial effusion에서 액체가 고이는 공간은?',o:['Fibrous pericardium 바깥','Parietal과 visceral serous pericardium 사이','Myocardium 안','Endocardium 안쪽'],a:1,e:'두 장막 사이의 pericardial cavity.'},
 {q:'Mitral valve가 있는 곳은?',o:['RA와 RV 사이','LA와 LV 사이','LV와 aorta 사이','RV와 pulmonary trunk 사이'],a:1,e:'왼쪽 방실판막, 판막 두 장(bicuspid).'},
 {q:'방실판막이 심방 쪽으로 뒤집히지 않게 잡는 구조는?',o:['Chordae tendineae와 papillary muscles','Interventricular septum','Fossa ovalis','Coronary sinus'],a:0,e:'심실 수축 때 papillary muscle도 수축해 줄을 당긴다.'},
 {q:'산소가 많은 피가 흐르는 혈관은?',o:['Pulmonary trunk','Pulmonary veins','Superior vena cava','Coronary sinus'],a:1,e:'폐에서 산소를 받은 피가 pulmonary veins로 LA에 들어간다.'},
 {q:'왼심실 벽이 오른심실보다 두꺼운 이유는?',o:['더 많은 피를 받아서','온몸으로 보내기 위해 더 높은 압력을 만들어야 해서','판막이 더 많아서','산소가 많은 피를 받아서'],a:1,e:'체순환은 저항이 커서 높은 압력이 필요하다.'}
],
terms:[['종격','mediastinum',''],['심첨 / 심저','apex / base',''],['심막 / 심막강','pericardium / pericardial cavity',''],['심막삼출 / 심장눌림증','pericardial effusion / cardiac tamponade',''],['심방 / 심실','atrium / ventricle',''],['심외막 / 심근 / 심내막','epicardium / myocardium / endocardium',''],['삼첨판 / 승모판','tricuspid / mitral valve',''],['반월판','semilunar valve','pulmonary, aortic'],['힘줄끈 / 유두근','chordae tendineae / papillary muscles',''],['관상동맥 / 관상정맥동','coronary artery / coronary sinus','']],
check:['심초음파 각 view의 화면 좌우 표시 관례 (확인 필요)']
},

/* ---------------- 5 ---------------- */
{
id:'u05', no:5, title:'심장의 전기와 박동 주기', en:'Cardiac Conduction & Cycle', topic:'Heart anatomy and physiology',
problem:{
 title:'"QRS 바로 뒤에 승모판이 닫히는 거 보여 줘"',
 scene:`<p>심초음파를 찍을 때 환자 가슴에 심전도(ECG) 전극을 붙이자, 화면 아래에 ECG 파형이 함께 흐릅니다. 선배가 영상을 멈추고 말합니다.</p><p>"P파 다음에 심방이 짜 주고, QRS 바로 뒤에 승모판이 닫혀. 대동맥판은 언제 열릴까? 그리고 이 환자 EF가 35%래. 무슨 뜻일까?"</p>`,
 mission:'심장의 전기 신호가 어디서 시작해 어떤 길로 퍼지는지 말하고, ECG의 P, QRS, T가 각각 무엇을 뜻하는지 설명하라. 한 번의 박동 동안 방실판막과 반월판이 언제 열리고 닫히는지 순서대로 말하고, 박출률(EF)과 심박출량의 뜻을 설명하라.'
},
guess:'힌트: 심장은 뇌가 명령하지 않아도 스스로 뛴다. 판막은 압력 차로 움직인다. 심실이 한 번 짤 때 안에 있던 피를 몇 퍼센트 내보낼까?',
tools:[
 ['자극전도계 (conduction system)','SA node에서 Purkinje fiber까지.'],
 ['심전도 (ECG)','P, QRS, T가 뜻하는 것.'],
 ['심장 주기 (cardiac cycle)','네 단계와 판막, 심음.'],
 ['심박출량과 조절 (cardiac output)','HR, SV, EF, Frank–Starling.']
],
steps:[
 {q:'심장을 몸에서 꺼내도 한동안 뛴다. 박동의 시작 신호는 어디서 나올까? 그 신호는 왜 심실에 바로 가지 않고 잠깐 멈출까?',
  hint:'심방이 먼저 짜서 심실을 채워야 한다.',
  title:'자극전도계',
  body:`<p>심근 일부는 스스로 탈분극하는 <b>autorhythmic cells</b>입니다.</p>
<ol><li><b>SA (sinoatrial) node</b>: 오른심방 벽, SVC 입구 근처. 가장 빨리 스스로 흥분하므로 <b>pacemaker</b>가 된다. 정상 리듬을 sinus rhythm이라 한다.</li>
<li>심방 근육을 따라 퍼져 두 심방이 수축.</li>
<li><b>AV (atrioventricular) node</b>: 심방중격 아래쪽. 신호가 여기서 약 0.1초 <b>지연</b>된다 → 심방이 수축을 마쳐 심실을 채울 시간.</li>
<li><b>AV bundle (bundle of His)</b> → 심실중격의 <b>right and left bundle branches</b> → <b>Purkinje fibers</b>: 심첨부부터 위쪽으로 심실 근육을 흥분시켜, 치약 짜듯 아래에서 위로(대동맥, 폐동맥 쪽으로) 피를 짜낸다.</li></ol>
<p>자율신경은 속도를 조절만 한다: 교감신경은 빠르게, 부교감(vagus nerve)은 느리게.</p>`},
 {q:'ECG의 P파, QRS, T파는 각각 심장의 어느 부분이 무엇을 하는 순간일까? 심방이 재분극하는 파는 왜 안 보일까?',
  hint:'ECG는 근육의 움직임이 아니라 전기 변화를 그린다. 전기가 먼저, 수축은 바로 뒤.',
  title:'심전도 (ECG)',
  body:`<div class="tbl"><table><tr><th>파형</th><th>전기 사건</th><th>바로 뒤에 일어나는 기계적 사건</th></tr>
<tr><td><b>P wave</b></td><td>심방 탈분극</td><td>심방 수축</td></tr>
<tr><td><b>QRS complex</b></td><td>심실 탈분극 (심방 재분극이 여기에 묻힘)</td><td>심실 수축 시작</td></tr>
<tr><td><b>T wave</b></td><td>심실 재분극</td><td>심실 이완</td></tr></table></div>
<ul><li>P–R interval: 심방 흥분 시작부터 심실 흥분 시작까지(AV node 지연 포함).</li>
<li>심방 재분극은 QRS와 같은 시간에 일어나는데 QRS가 훨씬 커서 가려진다.</li>
<li>심근은 <b>긴 불응기(refractory period)</b>를 가져 골격근처럼 수축이 겹쳐 지속(tetanus)되지 않는다. 그래서 펌프가 계속 채우고 짜기를 반복할 수 있다.</li></ul>`},
 {q:'심실이 수축하기 시작했는데 대동맥판은 아직 닫혀 있다. 그 짧은 순간 심실 안에서는 무슨 일이 일어날까?',
  hint:'출입문이 모두 닫힌 방에서 벽이 조여 오면 부피는 그대로, 압력만 오른다.',
  title:'심장 주기 (Cardiac cycle)',
  body:`<ol><li><b>Ventricular filling</b> (mid-to-late diastole): 방실판막 열림, 반월판 닫힘. 피가 심방에서 심실로 대부분 저절로 흘러들고, 마지막에 <b>심방 수축(P파 뒤)</b>이 조금 더 채운다. 이때 심실 부피가 최대 = <b>EDV</b>(end-diastolic volume).</li>
<li><b>Isovolumetric contraction</b> (QRS 뒤): 심실 압력이 심방보다 높아져 <b>방실판막이 닫힘(S1, "lub")</b>. 반월판은 아직 닫혀 있어 부피는 그대로, 압력만 오른다.</li>
<li><b>Ventricular ejection</b>: 심실 압력이 대동맥·폐동맥 압력을 넘으면 <b>반월판이 열려</b> 피가 나간다. 남은 부피 = <b>ESV</b>(end-systolic volume).</li>
<li><b>Isovolumetric relaxation</b> (T파 뒤): 심실이 이완해 압력이 동맥보다 낮아지면 <b>반월판이 닫힘(S2, "dub")</b>. 방실판막도 아직 닫혀 있다. 심실 압력이 심방보다 낮아지면 방실판막이 열리고 다시 1로.</li></ol>
<p>수축기 <b>systole</b>, 이완기 <b>diastole</b>. 판막이 제대로 안 닫혀 피가 거꾸로 새거나(regurgitation) 좁아져(stenosis) 생기는 소리를 murmur라 한다.</p>`},
 {q:'심장은 1분에 피를 얼마나 내보낼까? 한 번에 내보내는 양은 무엇으로 정해질까?',
  hint:'1분 동안 = 몇 번 × 한 번에 얼마. 한 번에 얼마 = 채운 양 − 남은 양.',
  title:'심박출량과 조절',
  body:`<ul><li><b>Stroke volume (SV) = EDV − ESV</b>. 교재 예: 120 − 50 = 70 mL.</li>
<li><b>Cardiac output (CO) = HR × SV</b>. 예: 75회/분 × 70 mL ≈ 5.25 L/분. 안정 시 성인 CO는 대략 5 L/분.</li>
<li><b>Ejection fraction (EF) = SV ÷ EDV</b>. 위 예에서 70 ÷ 120 ≈ 58%. 심실이 채운 피 중 몇 %를 짜냈는지. EF가 낮으면 펌프 힘이 약하다는 뜻이다. 정상 기준값은 지침에 따라 다르다 (확인 필요).</li>
<li>SV를 바꾸는 세 요인: <b>preload</b>(얼마나 채워졌나, 많이 늘어날수록 세게 짠다 = <b>Frank–Starling law</b>), <b>contractility</b>(같은 길이에서 얼마나 세게, 교감신경·epinephrine이 높임), <b>afterload</b>(동맥 압력이라는 저항, 고혈압에서 커짐).</li>
<li>HR: 교감신경과 epinephrine이 높이고, 부교감(vagus)이 낮춘다.</li></ul>`}
],
solve:`<ol>
<li><b>전기의 길</b>: SA node → 심방 → AV node(지연) → AV bundle → bundle branches → Purkinje fibers → 심실 근육(심첨부에서 위로).</li>
<li><b>ECG</b>: P = 심방 탈분극, QRS = 심실 탈분극(심방 재분극이 묻힘), T = 심실 재분극. 각 전기 사건 바로 뒤에 수축과 이완이 따른다.</li>
<li><b>판막 순서</b>: P파 뒤 심방 수축으로 심실 채움 끝 → QRS 뒤 심실 수축 시작, 심실 압력 &gt; 심방 압력 → <b>방실판막(승모판) 닫힘</b>(S1) → 등용적 수축 → 심실 압력 &gt; 대동맥 압력 → <b>대동맥판 열림</b>(박출) → T파 뒤 이완, 심실 압력 &lt; 대동맥 압력 → <b>대동맥판 닫힘</b>(S2) → 등용적 이완 → 심실 압력 &lt; 심방 압력 → <b>승모판 열림</b>(채움).</li>
<li><b>EF 35%</b>: 심실이 채운 피의 35%만 한 번에 내보낸다는 뜻으로, 앞의 교재 예(약 58%)보다 낮아 짜는 힘이 약할 수 있음을 뜻한다. 진단은 의사의 몫이다. <b>CO</b>는 HR × SV로 1분 동안 내보내는 양이다.</li>
</ol>`,
sono:`<p>심초음파에서 ECG를 함께 기록하는 이유는 영상의 어느 순간이 수축기인지 이완기인지 맞추기 위해서입니다. 예를 들어 심실 크기를 잴 때 이완기 말(QRS 무렵)과 수축기 말을 ECG로 골라 측정한다고 알려져 있습니다 (확인 필요).</p>`,
quiz:[
 {q:'정상 심장의 pacemaker는?',o:['AV node','SA node','Bundle of His','Purkinje fibers'],a:1,e:'가장 빨리 스스로 탈분극하는 SA node.'},
 {q:'QRS complex가 나타내는 것은?',o:['심방 탈분극','심실 탈분극','심실 재분극','심방 수축'],a:1,e:'심방 재분극도 같은 시간에 있지만 QRS에 가려진다.'},
 {q:'첫 번째 심음(S1)은 무엇이 닫힐 때 나는가?',o:['반월판','방실판막','대동맥판만','폐동맥판만'],a:1,e:'심실 수축 시작에 방실판막(tricuspid, mitral)이 닫힌다.'},
 {q:'EDV 140 mL, ESV 70 mL이면 EF는?',o:['30%','50%','70%','100%'],a:1,e:'SV = 70, EF = 70 ÷ 140 = 50%.'},
 {q:'심실이 더 많이 채워질수록 더 세게 수축하는 원리는?',o:['Frank–Starling law','Virchow\'s triad','Boyle\'s law','Negative feedback'],a:0,e:'preload가 늘면 SV가 는다.'}
],
terms:[['동방결절 / 방실결절','SA node / AV node',''],['방실다발 / 다발갈래','AV bundle / bundle branches',''],['푸르키니에 섬유','Purkinje fibers',''],['탈분극 / 재분극','depolarization / repolarization',''],['수축기 / 이완기','systole / diastole',''],['등용적 수축','isovolumetric contraction',''],['이완기말 / 수축기말 용적','EDV / ESV',''],['1회 박출량 / 심박출량','stroke volume / cardiac output',''],['박출률','ejection fraction (EF)',''],['전부하 / 후부하','preload / afterload',''],['역류 / 협착','regurgitation / stenosis','']],
check:['EF 정상 기준값은 지침마다 다름 (확인 필요)','심초음파 측정 시점(ECG 기준) (확인 필요)']
}
);
