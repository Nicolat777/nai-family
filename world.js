"use strict";

window.worldBranches = [
  { id: "new-members", name: "额外分支", aliases: ["新成员"], description: "收录基础名录以外的生物与衍生形态，包括动物、食物及器物造型。" },
  { id: "culture", name: "文化图录", description: "收录以奶蛙形象为题材的虚构证件及艺术风格对照图。" }
];

const worldPlates = [
  {
    id: "banana", name: "奶蕉", branch: "new-members", familyType: "食物造型", provisional: false,
    aliases: ["香蕉奶蛙", "香蕉奶娃"], keywords: ["香蕉", "水果", "果柄"],
    portrait: "assets/community/banana.webp",
    caption: "奶蕉的双眼位于果柄下方。本站 AI 示意图。",
    description: "奶蕉是以香蕉为躯体的奶蛙衍生形象。“奶蕉”一名见于奶家军在 2026 年 11 月 19 日发布的单幅图，配文将它称为当日的水果。",
    details: ["原帖采用白色背景。黄色果身直立，向一侧弯曲，果柄切面与下端均呈褐色。两只绿眼位于果柄下方，口部为短横线，果身两侧没有可见的四肢。", "奶寿司保留了趴在饭团上的角色身体。奶蕉则把面部直接置于果皮之上，整根香蕉构成角色的轮廓。"],
    source: "奶家军（@naiwa1357）发布的奶蕉原图，2026 年 11 月 19 日",
    sourceUrl: "https://x.com/naiwa1357/status/2123251848304038130"
  },
  {
    id: "zodiac-hoods", name: "十二生肖奶蛙", branch: "expressions", owner: "founder", familyType: "服饰", provisional: false,
    aliases: ["生肖奶蛙", "十二生肖奶娃", "生肖装束", "虎帽", "兔帽", "牛帽"],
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
    id: "many-hands", familyType: "造型分支", branch: "new-members", name: "大脚奶娃", aliases: [], keywords: ["剁手奶娃", "多手奶娃", "多手奶蛙", "多臂", "长指"], provisional: false,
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
    id: "sushi", familyType: "食物造型", branch: "new-members", name: "奶寿司", aliases: [], keywords: ["奶蛙寿司", "奶娃寿司", "寿司蛙", "海苔", "握寿司"], provisional: false,
    caption: "海苔环住黄色的背，底下垫着白米饭。", description: "奶蛙趴在椭圆的饭团上，头和两只短手露在海苔之外。基座表面可辨认出独立的米粒。",
    details: ["黑色的海苔从背部一直包到饭团底下，把造型的上下两部分连在一起。"]
  },
  {
    id: "serpent", familyType: "生物", branch: "new-members", name: "奶蛇", aliases: [], keywords: ["托腮蛇形奶蛙", "蛇形", "盘蛇"], provisional: false,
    caption: "细长的身子盘起，一只深色的手托住下巴。", description: "两只绿眼睛长在圆圆的头上，下面连接着一道弯曲的长颈。颈腹露出整齐的横纹，身子在下方盘成一圈。",
    details: ["前肢抬至下颌处，形成与奶蛙托腮像相似的姿态。"]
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
    id: "framed-belly", familyType: "表情与姿态", branch: "expressions", name: "mj奶娃", provisional: false, aliases: ["大肚奶娃", "画框里的大肚奶蛙", "画中奶蛙", "巨肚", "画框", "MJ奶娃"],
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
    id: "omurice", familyType: "食物造型", branch: "new-members", name: "奶蛋包饭", aliases: [], keywords: ["奶蛙蛋包饭", "奶娃蛋包饭", "蛋皮饭", "番茄酱"], provisional: false,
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
  ["police","founder","服饰","警服敬礼",["警察奶蛙","警察奶娃","敬礼"],"角色身穿蓝色制服，佩戴领带、肩章、徽章与制式帽，一手举至帽檐。后方车辆顶部可见红蓝色警灯。"],
  ["maid","founder","服饰","女仆装束",["女仆奶蛙","女仆奶娃","围裙"],"角色身着深色连衣裙和粉色围裙，佩戴褶边头饰、蕾丝手套与搭扣鞋，胸前与鬓侧饰有蝴蝶结。"],
  ["milk-carton","egg","姿态","坐姿捧盒饮用",["奶蛋喝奶","饮料盒","抱奶盒"],"蛋形角色呈坐姿，双臂环抱蓝白色饮料盒，吸管由盒顶伸至口部。盒面另印有一只黄色蛋形角色。本图依据外形归入奶蛋图版。"],
  ["santa","egg","服饰","圣诞装束",["圣诞奶蛋","圣诞帽"],"奶蛋戴红帽，身穿白色毛边红衣。帽檐饰有绿叶与红果，颈部系蝴蝶结和金色铃铛，腰间束深色皮带。"]
].map(([id,owner,familyType,name,aliases,caption]) => ({
  id, owner, familyType, name, aliases, caption, branch: "expressions",
  description: "", details: [], portrait: "assets/imports/"+id+".png"
}));

window.worldEntries = worldPlates.map(plate => ({
  provisional: true,
  source: plate.provisional === false ? "本站收录的来图，名称由图鉴维护者指定。" : "用户提供的来图，名称按画面特征暂定。",
  portrait: "assets/world/" + plate.id + ".webp",
  ...(plate.branch === "expressions" ? {owner:"founder"} : {}),
  ...plate
})).concat(characterStudies);

window.characterPoses = window.worldEntries.filter(entry => entry.owner);
window.naiwaPoses = window.characterPoses.filter(entry => entry.owner === "founder");
function entryUrl(entry) {
  if (!entry.owner) return "wiki.html?entry="+encodeURIComponent(entry.id);
  // Keep the original three pose bookmarks on the existing subject page.
  const parent = ["red-face","raised-fist","framed-belly"].includes(entry.id) ? "?view=naiwa" : "?entry="+entry.owner;
  return "wiki.html"+parent+"#pose-"+encodeURIComponent(entry.id);
}
window.familyEntries = [...window.members, ...window.worldEntries.filter(entry => entry.branch !== "expressions")];
