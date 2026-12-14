"use strict";

window.worldBranches = [
  { id: "new-members", name: "额外分支", aliases: ["新成员"], description: "收录基础名录以外的生物与衍生形态，包括动物、食物及器物造型。" },
  { id: "culture", name: "文化图录", description: "收录以奶蛙形象为题材的虚构证件及艺术风格对照图。" }
];

const worldPlates = [
  {
    id: "banana", name: "奶蕉", branch: "new-members", familyType: "食物造型", provisional: false,
    aliases: ["香蕉奶蛙"], keywords: ["香蕉", "水果", "果柄"],
    portrait: "assets/community/banana.webp",
    caption: "奶蕉的双眼位于果柄下方。本站 AI 示意图。",
    description: "奶蕉是以香蕉为躯体的奶蛙衍生形象。“奶蕉”一名见于奶家军在 2026 年 11 月 19 日发布的单幅图，配文将它称为当日的水果。",
    details: ["原帖采用白色背景。黄色果身直立，向一侧弯曲，果柄切面与下端均呈褐色。两只绿眼位于果柄下方，口部为短横线，果身两侧没有可见的四肢。", "奶寿司保留了趴在饭团上的角色身体。奶蕉则把面部直接置于果皮之上，整根香蕉构成角色的轮廓。"],
    source: "奶家军（@naiwa1357）发布的奶蕉原图，2026 年 11 月 19 日",
    sourceUrl: "https://x.com/naiwa1357/status/2123251848304038130"
  },
  {
    id: "zodiac-hoods", name: "十二生肖奶蛙", branch: "expressions", owner: "founder", familyType: "服饰", provisional: false,
    aliases: ["生肖奶蛙", "生肖装束", "虎帽", "兔帽", "牛帽"],
    portrait: "assets/community/zodiac-hoods.webp",
    caption: "本站 AI 服饰示意图。从左至右为虎、兔、牛三款头套。",
    description: "2026 年 11 月 25 日，奶家军发布以十二生肖为题的十二幅组图，并以多种语言邀请读者选择自己的属相。",
    details: ["此处另绘三款头套作为服饰示例。虎帽以额部条纹、兔帽以直立长耳、牛帽以短角和黑白斑纹区分属相。三幅均保留奶蛙双手扶腹的站姿。"],
    source: "奶家军（@naiwa1357）发布的十二生肖组图，2026 年 11 月 25 日",
    sourceUrl: "https://x.com/naiwa1357/status/2125408171120533804"
  },
  {
    id: "handle-creature", familyType: "生物", branch: "new-members", name: "电锯奶豆", aliases: [], keywords: ["小手", "小兽", "提柄小兽", "提把", "灰色提柄"], provisional: false,
    caption: "电锯奶豆头顶有一道黑色提柄，灰色锯片垂到脸侧。", description: "电锯奶豆的身体短而圆，两只小脚露在肚皮下方。头顶架着一道黑灰色的弯柄，一侧的灰色锯片遮住了半边脸。",
    details: ["身体右侧有一条上翘的细尾，头顶提柄位于身体的纵轴上方。"]
  },
  {
    id: "many-hands", familyType: "造型分支", branch: "new-members", name: "大脚奶蛙", aliases: [], keywords: ["剁手奶蛙", "多手奶蛙", "多臂", "长指"], provisional: false,
    caption: "一只手高举，另一只横在身前。", description: "四肢末端可见数个手掌状结构，指部细长且分开。上方的掌心迎向光线，横过身前的手则向画面右侧伸展。",
    details: ["接近地面的肢端亦呈掌状，深色背景与指部轮廓之间存在明显的明度差异。"]
  },
  {
    id: "wheelchair", familyType: "造型分支", branch: "new-members", name: "轮椅奶蛋", aliases: [], keywords: ["轮椅上的蛋形小蛙", "蛋形奶蛙"], provisional: false,
    caption: "深色轮椅上坐着一只黄色的蛋形角色。", description: "圆滚滚的角色坐在黑色坐垫上，扶手恰好位于身体两侧。椅背后露出推把，前方有两只小轮。",
    details: ["轮椅侧面的大轮与奶蛋的身体差不多宽，细辐条在深色背景前仍然清晰可见。"]
  },
  {
    id: "long-tail", familyType: "造型分支", branch: "new-members", name: "长尾奶蛙", aliases: ["长尾形态", "鱼尾形态"],
    caption: "黄色身体向下收成一截斜尾。", description: "它侧身向左，头部和奶白色肚皮之间没有明显的颈部。两侧垂着短肢，身体末端向右下方伸去。",
    details: ["躯干外形与奶鱼相近。原图下缘裁去部分尾端，尾鳍形状无法据此确定。"]
  },
  {
    id: "sushi", familyType: "食物造型", branch: "new-members", name: "奶寿司", aliases: [], keywords: ["奶蛙寿司", "寿司蛙", "海苔", "握寿司"], provisional: false,
    caption: "海苔环住黄色的背，底下垫着白米饭。", description: "奶蛙趴在椭圆的饭团上，头和两只短手露在海苔之外。基座表面可辨认出独立的米粒。",
    details: ["黑色的海苔从背部一直包到饭团底下，把造型的上下两部分连在一起。"]
  },
  {
    id: "serpent", familyType: "生物", branch: "new-members", name: "奶蛇", aliases: [], keywords: ["托腮蛇形奶蛙", "蛇形", "盘蛇"], provisional: false,
    caption: "细长的身子盘起，一只深色的手托住下巴。", description: "两只绿眼睛长在圆圆的头上，下面连接着一道弯曲的长颈。颈腹露出整齐的横纹，身子在下方盘成一圈。",
    details: ["前肢抬至下颌处，形成与奶蛙托腮像相似的姿态。"]
  },
  {
    id: "naixian", name: "奶线", branch: "new-members", familyType: "生物", provisional: false,
    aliases: [], keywords: ["细长", "线状", "长颈", "长腿", "环形躯干", "三足"],
    portrait: "assets/world/naixian.png",
    caption: "奶线的颈部向上弯起，躯干呈环状，图中可见三条细长的腿。",
    description: "奶线是奶家族中以线状躯体为特征的生物。其身体呈黄色，头部与长颈连成一体。躯干自颈部下方向后延伸，在末端折回，形成横向的环状轮廓。",
    details: [
      "图中奶线侧身站立，头部转向画面正前方。双眼呈椭圆形，口部为一道略向上弯的短线。颈部在接近躯干处逐渐加宽。",
      "躯干下方可辨认出三条近乎平行的长腿，足端落在同一平面上。奶蛇的躯体也呈弯曲的线形，但其下段盘绕在地面上，奶线的环状躯干则由长腿支撑。"
    ],
    source: "本站收录的奶线原图，名称由图鉴维护者指定。"
  },
  {
    id: "kingdom-card", familyType: "文化图录", branch: "culture", name: "奶蛙王国国民身份证", aliases: ["奶蛙王國國民身分證", "奶蛙王国身份证", "国民身份证"], provisional: false,
    caption: "奶黄色卡面右边印着奶蛙的托腮照。", description: "这张虚构证件把奶蛙写进姓名栏，配上肖像、编号、印章和签发日期。日期使用了画中虚构的“天奶”纪年。",
    source: "用户提供的证件插图，卡面题名为「奶蛙王國國民身分證」。",
    details: ["证件把小太阳图案放在左上方，右侧的照片旁也画了一枚带面孔的太阳。两处装饰与同样浅黄的卡面呼应。"]
  },
  {
    id: "nai-foot", familyType: "生物", branch: "new-members", name: "奶脚", aliases: ["A.奶脚", "A. 奶脚"], provisional: false,
    caption: "奶脚的头像连着一只向右伸展的大脚。", description: "一颗带绿眼睛的黄脑袋从脚掌后部伸出来。身体前端贴地展开，能辨出排列在一起的脚趾。",
    source: "原图题为「A.奶脚」，署名「奶史ai」。本页使用 AI 辅助提取的透明图，趾缝和被文字遮住的轮廓经过补全。",
    details: ["头颈从足跟上方伸出，足掌前部横向展开，趾部可分别辨认。"]
  },
  {
    id: "art-styles", familyType: "文化图录", branch: "culture", name: "奶蛙的十六种艺术风格", aliases: ["艺术史", "风格图", "十六宫格", "16种风格"],
    keywords: ["拜占庭风格", "哥特艺术", "人文主义", "洛可可", "新古典主义", "印象派", "后印象派", "现实主义", "野兽派", "立体主义", "未来主义", "达达主义", "超现实主义", "波普艺术", "极简主义", "观念艺术"],
    caption: "四行四列的小图把同一角色交给十六种风格来画。", description: "第一行依次标出拜占庭风格、哥特艺术、人文主义和洛可可。各格分别采用服饰、色块、几何平面与线条表现同一角色。",
    details: ["第二行从新古典主义排到印象派、后印象派和现实主义。第三行依次是野兽派、立体主义、未来主义和达达主义，其中立体主义把身体折成许多棱面。", "最后一行是超现实主义、波普艺术、极简主义和观念艺术。极简主义只留下黄色圆角块和两只绿眼睛，观念艺术一格直接写着角色的名字。各格名称沿用来图题签。"]
  },
  {
    id: "red-face", familyType: "表情与姿态", branch: "expressions", name: "红脸皱眉", aliases: ["红温", "红脸", "怒容"],
    caption: "双眉向中间压低，嘴角也绷了起来。", description: "这是只截到胸口的近景。头顶与脸颊的深红色向下渐渐变淡，眼睛仍露着一圈绿色。",
    details: ["画面里只有这副表情。角色盯向前方，眉眼和咧开的嘴一起传达了紧绷的神态。"]
  },
  {
    id: "raised-fist", familyType: "表情与姿态", branch: "expressions", name: "低头握拳", aliases: ["握拳", "举拳", "看拳头"],
    caption: "奶蛙低下头，看向胸前的拳头。", description: "一只深色的手攥成拳，举在浅色肚皮前。奶蛙的视线顺着抬起的胳膊落向拳面，嘴角还带着一点弧度。",
    details: ["画面为白底半身像，前景仅见胸前的拳头。"]
  },
  {
    id: "framed-belly", familyType: "表情与姿态", branch: "expressions", name: "mj奶蛙", provisional: false, aliases: ["大肚奶蛙", "画框里的大肚奶蛙", "画中奶蛙", "巨肚", "画框", "MJ奶蛙"],
    caption: "头部位于画框上缘，放大的腹部占据前景。", description: "画面把浅色腹部夸张地放大，两条胳膊落在肚皮上方，身后才露出金色画框。",
    details: ["收录图裁自原截图中央，保有框边与下方深色铭牌。铭牌文字无法辨读。"]
  },
  {
    id: "spirit", familyType: "生物", branch: "new-members", name: "奶灵", aliases: ["奶家新成员奶灵"], provisional: false,
    caption: "三个角度并排展示奶灵悬在空中的样子。", description: "奶灵的下摆像一圈起伏的波浪，两条小胳膊垂在身侧。脚下有影子，与身体隔着一线空白。",
    source: "用户提供的视频号截图，发布账号「可爱小奶蛙」，发布文案含「奶家新成员 奶灵」与「#奶灵」。",
    details: ["左边和中间的形象转向不同方向，都能看到眼睛和嘴。右边的背影露出一整片黄色，没有五官。"]
  },
  {
    id: "omurice", familyType: "食物造型", branch: "new-members", name: "奶蛋包饭", aliases: [], keywords: ["奶蛙蛋包饭", "蛋皮饭", "番茄酱"], provisional: false,
    caption: "蛋皮披在炒饭上，两只小手搭在肚子前。", description: "白盘里的奶蛙有一张立起的圆脸，往后摊开的金黄蛋皮盖住炒饭。番茄酱在蛋皮上画出一道红色曲线。",
    details: ["切开的番茄和西兰花靠着盘边，饭粒和青豆从蛋皮边缘露出来。"]
  },
  {
    id: "mug", familyType: "器物造型", branch: "new-members", name: "奶蛙咖啡杯", aliases: ["咖啡杯", "马克杯", "拿铁杯"],
    caption: "黄色杯身有手有脚，杯口露出拉花。", description: "两只绿眼睛嵌在杯沿下面，深色小手扶着浅黄的肚皮。右侧弯起的是杯把，杯中热饮上方升起一缕白汽。",
    details: ["杯底两侧保留足趾，前侧腹斑对应奶蛙站姿像的腹部。弧形杯耳与杯身之间留有空隙。"]
  },
  {
    id: "tart", familyType: "食物造型", branch: "new-members", name: "奶蛋挞", aliases: ["奶蛙蛋挞", "蛋挞奶蛙"],
    portrait: "assets/imports/tart.png",
    caption: "奶蛙头部露出黄色馅面，腹部四周环绕层叠的挞皮。",
    description: "奶蛋挞是以蛋挞外形构成的奶蛙衍生形态。角色正面朝向观者，躯干与挞馅连为一体，深色双手分置于腹部两侧。",
    details: ["馅面分布数处褐色斑块，外围挞皮边缘呈波状。两足自挞底伸出，支撑于白色圆盘上。"]
  },
  {
    id: "burger", familyType: "食物造型", branch: "new-members", name: "奶汉堡", aliases: ["奶蛙汉堡", "汉堡奶蛙"],
    portrait: "assets/imports/burger.png",
    caption: "汉堡上层面包构成头部，眼与口位于左侧。",
    description: "奶汉堡是以汉堡纵向分层结构构成的奶蛙衍生形态。上层面包呈圆顶状，表面有浅色芝麻，侧面保留奶蛙的绿眼与短口线。",
    details: ["黄色上肢从上层垂至肉饼两侧。绿色叶片位于肉饼与下层面包之间，下方露出一对足部。"]
  }
];

const characterStudies = [
  ["recline","founder","姿态","侧卧抬腿",["侧躺","卧姿"],"奶蛙侧身卧于浅色平面，一手搭于头顶，另一手贴近腹部；双腿屈伸，形成交叉的轮廓。"],
  ["prone","founder","姿态","俯卧托腮",["趴姿","双手捧脸"],"奶蛙正面俯卧，双肘支撑于前方，两手分别承托面颊。屈起的双腿位于头部后上方。"],
  ["heart","founder","姿态","倒立与心形符号",["倒立比心","爱心"],"角色以两前肢着地，一腿屈曲，另一腿向右伸展。右侧独立的粉色心形为画面附加符号。"],
  ["police","founder","服饰","警服敬礼",["警察奶蛙","敬礼"],"角色身穿蓝色制服，佩戴领带、肩章、徽章与制式帽，一手举至帽檐。后方车辆顶部可见红蓝色警灯。"],
  ["maid","founder","服饰","女仆装束",["女仆奶蛙","围裙"],"角色身着深色连衣裙和粉色围裙，佩戴褶边头饰、蕾丝手套与搭扣鞋，胸前与鬓侧饰有蝴蝶结。"],
  ["milk-carton","egg","姿态","坐姿捧盒饮用",["奶蛋喝奶","饮料盒","抱奶盒"],"蛋形角色呈坐姿，双臂环抱蓝白色饮料盒，吸管由盒顶伸至口部。盒面另印有一只黄色蛋形角色。本图依据外形归入奶蛋图版。"],
  ["santa","egg","服饰","圣诞装束",["圣诞奶蛋","圣诞帽"],"奶蛋戴红帽，身穿白色毛边红衣。帽檐饰有绿叶与红果，颈部系蝴蝶结和金色铃铛，腰间束深色皮带。"]
].map(([id,owner,familyType,name,aliases,caption]) => ({
  id, owner, familyType, name, aliases, caption, branch: "expressions",
  description: "", details: [], portrait: "assets/imports/"+id+".png"
}));

// 《奶家生物30强》的次序只用于图版索引。已有角色的异图由 owner 指向原词条。
const frogAtlas = {source:"Milky Frog《奶氏家族图鉴》", sourceUrl:"https://milkyfrog.com/"};
const speciesAtlas = {source:"《奶系生物》物种图鉴", sourceUrl:"https://nai-world.pages.dev/"};
const atlasMembers = [
  {
    id:"big-ears", name:"大耳奶兜", aliases:["奶兜","垂耳奶兜"], familyType:"生物", ...frogAtlas,
    caption:"大耳奶兜的白色躯体与粉色耳端。",
    description:"大耳奶兜是奶家族中具有一对长垂耳的白色角色。它与奶兔同列于《奶家生物30强》，两者的耳形与体色各异。",
    details:["长耳从头顶两侧向外舒展，在接近肩部的位置下垂。耳端的粉色较深，靠近头部的部分逐渐过渡为白色。","双臂沿体侧自然垂下，腹部略向前凸。肩部上方的两道弧线来自耳朵，双臂的位置在其下方。"]
  },
  {
    id:"god", name:"奶神", aliases:["奶神形态"], familyType:"造型分支", ...frogAtlas,
    caption:"奶神仰面伸展双臂，足尖相接。",
    description:"奶神是奶蛙衍生形象之一。《奶氏家族图鉴》将其单列，图像以仰面、展臂与双足并拢的姿态表现悬浮。",
    details:["画面采用正面视角。头部后仰，双臂由肩部向斜下方伸出，手掌朝向前方。浅色腹部位于画面中央。","身体外缘有一圈明亮的金色轮廓。与同组图版中的奶天使相比，奶神背后没有羽翼，双臂与双腿的排列接近左右对称。"]
  },
  {
    id:"angel", name:"奶天使", aliases:["天使奶蛙","有翼奶蛙"], familyType:"造型分支", ...frogAtlas,
    caption:"奶天使抬起一臂，白色羽翼向两侧展开。",
    description:"奶天使是背部生有白色羽翼的奶蛙衍生角色。其头部、浅色腹部以及颜色较深的手足延续了奶蛙的造型。",
    details:["图中一只手高举过头，另一只手向下伸展。双足离开地面，头部转向举手的一侧，构成斜向上升的姿态。","靠近画面左侧的翅膀完整可见，羽毛由内向外逐渐拉长。翅膀与手臂分别具有独立的轮廓。"]
  },
  {
    id:"tea", name:"奶茶", aliases:["奶茶杯","笑脸茶杯"], familyType:"器物造型",
    source:"Naiwa Hub《奶茶》正面图", sourceUrl:"https://naiwahub.com/zh/assets?character=tea",
    caption:"杯身带有笑脸，双手在胸前相合。",
    description:"奶茶是以带柄茶杯为主体的角色。杯口构成头顶的边缘，面部位于杯壁，腹部与双足位于杯身下半部。",
    details:["杯柄在画面右侧，双眼弯成弧线，嘴部张开。双手在嘴下方相合，指端与脚趾的颜色较深。","图鉴还收录了奶蛙咖啡杯与奶茶包。前者的杯口可见拉花，后者的躯干呈封口滤袋状，三者各自成条。"]
  },
  {
    id:"jumper", name:"奶跳蛙", aliases:["跳蛙","奶跳跳蛙"], familyType:"生物", ...frogAtlas,
    caption:"奶跳蛙的侧前方视图，短足从腹下伸出。",
    description:"奶跳蛙是《奶氏家族图鉴》收录的矮身角色。它的背部圆拱，身体前端较宽，下缘紧贴足部。",
    details:["图中眼睛分居头部两侧，嘴部仅有一条短线。侧面轮廓自额顶向后连续下降，腹面颜色略浅。","奶豆与奶跳蛙的图像都以小型躯体和短足为特征。奶豆常见正面立像，奶跳蛙的侧前方视图则能看出向后延伸的躯干。"]
  },
  {
    id:"capybara", name:"奶水豚", aliases:["水豚奶蛙","奶卡皮巴拉","卡皮巴拉"], familyType:"生物",
    caption:"奶水豚呈坐姿，吻部宽阔，头顶有一对短耳。",
    description:"奶水豚是以水豚为原型的四足角色。吻部前突、耳廓短圆，躯体呈黄色，胸腹处有一片浅色区域。",
    details:["两只眼睛的位置高于鼻孔，眼睑半垂。耳朵位于头顶两侧，耳尖颜色略深。","图中前肢并列支撑身体，后肢屈曲，坐姿使背部至臀部连成一道弧线。其短耳和宽吻可与大圆耳、长尾的奶鼠相区别。"]
  },
  {
    id:"penguin", name:"奶企鹅", aliases:["企鹅奶蛙"], familyType:"生物",
    caption:"奶企鹅的深色背部与浅色腹面。",
    description:"奶企鹅是以企鹅为原型的直立角色。深色羽区由头顶延伸至背部，双翼贴在躯干两侧。",
    details:["面部与体侧保留黄色，腹面为椭圆形白斑。靠近头顶的深色区域沿脸颊后方向下延伸，与浅色腹面形成分界。","双脚较短，趾端向前伸出。奶鸟也以双足站立，其腿部明显较长，躯干呈横向椭圆形。"]
  },
  {
    id:"crab", name:"奶蟹", aliases:["奶螃蟹","螃蟹奶蛙"], familyType:"生物",
    caption:"奶蟹正面像，双螯分列甲壳两侧。",
    description:"奶蟹是以蟹类为原型的角色。头胸部呈横向展开的扁圆形，眼和口位于甲壳前缘。",
    details:["一对大型螯足向前下方伸出，内侧的钳尖相向。细长的步足从甲壳两侧向外弯折，可见数处关节。","奶蝎也具有一对螯足。两者的主要区别在于躯干比例和尾部结构，奶蟹的背部上方没有翘起的分节长尾。"]
  },
  {
    id:"turtle", name:"奶龟", aliases:["奶乌龟","乌龟奶蛙"], familyType:"生物",
    caption:"奶龟背负橄榄绿色甲壳，头颈向上伸出。",
    description:"奶龟是以龟类为原型的四足角色。拱起的背甲覆盖躯干，黄色的头、颈和四肢伸出甲壳边缘。",
    details:["背甲由数块边界清晰的多边形甲片构成，外缘另有一圈较浅的窄边。颈部上举，双眼和短小的口部位于头部正面。","四肢粗短，足端排列着浅色的趾甲。图版采用侧前方视角，同时呈现面部与背甲上的纹理。"]
  },
  {
    id:"bird", name:"奶鸟", aliases:["长腿奶鸟","奶小鸟"], familyType:"生物",
    caption:"奶鸟的卵形躯体由两条细长的腿支撑。",
    description:"奶鸟是以鸟类为原型的双足角色。头部与躯干相连，身体的长轴接近水平，尾端略尖。",
    details:["图中双眼靠近身体前端，嘴部呈一条短线。小翼紧贴体侧，下腹色泽较浅，两足的趾端向前展开。","奶鸡具有突出的红色鸡冠和扇形尾羽。奶鸟的头顶和背部连成平滑的弧线，双腿在轮廓中所占比例较高。"]
  },
  {
    id:"elephant", name:"奶象", aliases:["奶大象","大象奶蛙"], familyType:"生物",
    caption:"奶象的长鼻向下垂落，末端向内卷曲。",
    description:"奶象是以象为原型的四足角色。其外形以宽耳、长鼻和柱状四肢为主要特征。",
    details:["宽大的耳廓覆盖头部侧面，内侧可见浅色凹面。长鼻自双眼之间向下延伸，鼻端在接近地面处卷起。","背部自肩部缓缓向后倾斜，细尾沿后肢下垂。图中身体整体为黄色，耳廓和腹部的明暗变化勾勒出身体各部分的界限。"]
  },
  {
    id:"scorpion", name:"奶蝎", aliases:["奶蝎子","蝎子奶蛙"], familyType:"生物",
    caption:"奶蝎的分节长尾在背上方弯成弧形。",
    description:"奶蝎是以蝎类为原型的角色。前方有一对螯肢，后方的分节长尾上举并向头部方向回弯。",
    details:["圆形头部高于螯肢，双眼朝向前方。数对细长的步足从躯干两侧伸出，各节之间有明显的折角。","尾节由一连串圆钝的节段组成，末端收窄。尾部弧线在画面中高于头顶，是其与奶蟹相区别的特征。"]
  },
  {
    id:"shrimp", name:"奶虾", aliases:["奶大虾","虾形奶蛙"], familyType:"生物",
    caption:"奶虾的两条触须越过头顶，尾扇向腹侧弯曲。",
    description:"奶虾是以虾类为原型的角色。其身体从头胸部向尾部逐节收窄，腹部向内蜷曲。",
    details:["长触须自眼睛上方伸出，越过背部向后延伸。口部下方排列着短小的附肢，腹侧的颜色由金黄过渡至浅橙。","腹节的边缘彼此叠接，尾端展开为扇形。与奶蝎上举的分节尾部相比，奶虾的尾扇位于头部下方。"]
  },
  {
    id:"lamp", name:"奶灯", aliases:["奶台灯","台灯奶蛙"], familyType:"器物造型",
    caption:"奶灯的头部呈灯罩状，罩内悬有灯泡。",
    description:"奶灯是将台灯结构与奶蛙形象结合的器物角色。灯罩构成头部，弯曲的灯颈连接灯罩与圆腹形的底座。",
    details:["双眼与口部位于灯罩顶部，灯泡悬在罩内中央。点亮时，灯罩内壁呈暖黄色，光线投向角色腹部。","躯干保留了奶蛙双手扶腹的姿态，两只脚位于底端。灯颈从腹部后方向上弯曲，使灯罩与身体之间形成一处空隙。"]
  },
  {
    id:"teabag", name:"奶茶包", aliases:["茶包奶蛙","奶茶袋"], familyType:"器物造型",
    caption:"奶茶包的上缘有封口，袋底可见茶叶。",
    description:"奶茶包是以滤泡茶袋为主体的器物角色。袋口平直，两肩向外倾斜，下半部呈鼓起的圆袋形。",
    details:["双眼与口部位于封口下方，两条短臂沿袋身垂下。浅色腹面具有细密的滤纸纹理，底部透出深色的茶叶。","《奶家生物30强》将奶茶与奶茶包分别列为第 19 号和第 30 号。前者具备杯口与杯柄，后者可凭袋口的压纹和下方的茶叶辨认。"]
  }
].map(info => ({
  ...speciesAtlas, ...info, branch:"new-members", provisional:false,
  portrait:"assets/atlas/"+info.id+".webp"
}));

const atlasPoses = [
  ["soy-bowl","soy","双手捧碗","豆奶手捧一只银色金属碗，身体微向前倾，一足迈出。",frogAtlas],
  ["serpent-coil","serpent","盘身直立","奶蛇的尾部在地面盘成一圈，前段直立，露出颜色较浅的腹鳞。",speciesAtlas],
  ["rabbit-paws","rabbit","屈爪站立","奶兔两只前爪屈于胸前，双耳竖起，短尾从身体后方露出。",speciesAtlas]
].map(([id,owner,name,caption,credit]) => ({
  id, owner, name, caption, ...credit, familyType:"姿态", branch:"expressions",
  aliases:[window.members.concat(worldPlates).find(m=>m.id===owner).name+name],
  portrait:"assets/atlas/"+id+".webp", description:"", details:[]
}));

window.worldEntries = worldPlates.map(plate => ({
  provisional: true,
  source: plate.provisional === false ? "本站收录的来图，名称由图鉴维护者指定。" : "用户提供的来图，名称按画面特征暂定。",
  portrait: "assets/world/" + plate.id + ".webp",
  ...(plate.branch === "expressions" ? {owner:"founder"} : {}),
  ...plate
})).concat(characterStudies, atlasMembers, atlasPoses);

window.characterPoses = window.worldEntries.filter(entry => entry.owner);
window.naiwaPoses = window.characterPoses.filter(entry => entry.owner === "founder");
function entryUrl(entry) {
  if (!entry.owner) return "wiki.html?entry="+encodeURIComponent(entry.id);
  // Keep the original three pose bookmarks on the existing subject page.
  const parent = ["red-face","raised-fist","framed-belly"].includes(entry.id) ? "?view=naiwa" : "?entry="+entry.owner;
  return "wiki.html"+parent+"#pose-"+encodeURIComponent(entry.id);
}
window.familyEntries = [...window.members, ...window.worldEntries.filter(entry => entry.branch !== "expressions")];

window.top30 = [
  "founder","mouse","little","egg","bean","pink","dog","soy","cat","hen",
  "sigma","serpent","rabbit","fish","poo",...atlasMembers.map(m=>m.id)
].map((id,i) => {
  const member = window.familyEntries.find(m=>m.id===id);
  const pose = atlasPoses.find(p=>p.owner===id);
  return {member, number:i+1, image:pose || member};
});
