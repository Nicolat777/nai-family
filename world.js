"use strict";

window.worldBranches = [
  { id: "creatures", name: "奇异生物", description: "奶灵和奶脚等形象收在「生物」下，多手、长尾和轮椅造型收在「造型分支」下。" },
  { id: "objects", name: "食物与器物", description: "海苔、蛋皮和杯把也能成为奶蛙造型的一部分。" },
  { id: "expressions", name: "表情与姿态", description: "近看眉眼、拳头和夸张的构图，读一张图里的神态。" },
  { id: "culture", name: "文化图录", description: "奶蛙在这些来图里成了证件上的人物，也成了比较艺术风格的主角。" }
];

const worldPlates = [
  {
    id: "handle-creature", familyType: "生物", branch: "creatures", name: "提柄小兽", aliases: ["提把", "灰色提柄"],
    caption: "小兽头顶的一截弯柄。", description: "浅黄色的身体底下露出两只小脚。黑灰色弯柄跨过头顶，接着一片垂到脸旁的灰色物件。",
    details: ["身体右侧还伸出一条上翘的细尾。来图只给出这个角度，提柄的用途没有题注。"]
  },
  {
    id: "many-hands", familyType: "造型分支", branch: "creatures", name: "多手奶蛙", aliases: ["多臂", "长指"],
    caption: "一只手高举，另一只横在身前。", description: "画面最醒目的是几只长指分开的手。上方的掌心迎向光线，横过身前的手则向画面右侧伸展。",
    details: ["靠近地面还能看见摊开的手指。暗色背景把指缝和肢体的外沿衬得很清楚。"]
  },
  {
    id: "wheelchair", familyType: "造型分支", branch: "creatures", name: "轮椅上的蛋形小蛙", aliases: ["轮椅", "蛋形奶蛙"],
    caption: "深色轮椅上坐着一只黄色的蛋形角色。", description: "圆滚滚的角色坐在黑色坐垫上，扶手恰好位于身体两侧。椅背后露出推把，前方有两只小轮。",
    details: ["侧面的大轮与身体差不多宽。图中没有角色题名，也没有交代它使用轮椅的故事。"]
  },
  {
    id: "long-tail", familyType: "造型分支", branch: "creatures", name: "长尾奶蛙", aliases: ["长尾形态", "鱼尾形态"],
    caption: "黄色身体向下收成一截斜尾。", description: "它侧身向左，头部和奶白色肚皮之间没有明显的颈部。两侧垂着短肢，身体末端向右下方伸去。",
    details: ["这个轮廓很像图鉴里的奶鱼。来图下沿截住尾尖，图上也没有题名，本条按可见的长尾命名。"]
  },
  {
    id: "sushi", familyType: "食物造型", branch: "objects", name: "奶蛙寿司", aliases: ["寿司蛙", "海苔", "握寿司"],
    caption: "海苔环住黄色的背，底下垫着白米饭。", description: "奶蛙趴在椭圆的饭团上，头和两只短手露在海苔之外。凑近看，底座还保留了一粒粒米饭的轮廓。",
    details: ["黑色的海苔从背部一直包到饭团底下，把造型的上下两部分连在一起。"]
  },
  {
    id: "serpent", familyType: "生物", branch: "creatures", name: "托腮蛇形奶蛙", aliases: ["奶蛇", "蛇形", "盘蛇"],
    caption: "细长的身子盘起，一只深色的手托住下巴。", description: "两只绿眼睛长在圆圆的头上，下面连接着一道弯曲的长颈。颈腹露出整齐的横纹，身子在下方盘成一圈。",
    details: ["它把手抬到下巴旁，摆出思考时托腮的姿势。"]
  },
  {
    id: "kingdom-card", familyType: "文化图录", branch: "culture", name: "奶蛙王国国民身份证", aliases: ["奶蛙王國國民身分證", "奶蛙王国身份证", "国民身份证"], provisional: false,
    caption: "奶黄色卡面右边印着奶蛙的托腮照。", description: "这张虚构证件把奶蛙写进姓名栏，配上肖像、编号、印章和签发日期。日期使用了画中虚构的“天奶”纪年。",
    source: "用户提供的证件插图，卡面题名为「奶蛙王國國民身分證」。",
    details: ["证件把小太阳图案放在左上方，右侧的照片旁也画了一枚带面孔的太阳。两处装饰与同样浅黄的卡面呼应。"]
  },
  {
    id: "nai-foot", familyType: "生物", branch: "creatures", name: "奶脚", aliases: ["A.奶脚", "A. 奶脚"], provisional: false,
    caption: "图上方写有「A.奶脚」，下方保留了「奶史ai」字样。", description: "一颗带绿眼睛的黄脑袋从脚掌后部伸出来。身体前端贴地展开，能辨出排列在一起的脚趾。",
    source: "用户提供的画面，角色名见图内「A.奶脚」，下方标有「奶史ai」。",
    details: ["角色置身昏暗的林地。画幅右上只留下一截白色弧线，没有展示它与其他选项的关系。"]
  },
  {
    id: "art-styles", familyType: "文化图录", branch: "culture", name: "奶蛙的十六种艺术风格", aliases: ["艺术史", "风格图", "十六宫格", "16种风格"],
    keywords: ["拜占庭风格", "哥特艺术", "人文主义", "洛可可", "新古典主义", "印象派", "后印象派", "现实主义", "野兽派", "立体主义", "未来主义", "达达主义", "超现实主义", "波普艺术", "极简主义", "观念艺术"],
    caption: "四行四列的小图把同一角色交给十六种风格来画。", description: "第一行依次标出拜占庭风格、哥特艺术、人文主义和洛可可。往下看，奶蛙时而穿着长袍，时而只剩几块颜色和几根轮廓线。",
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
    details: ["白色背景里没有对手或其他道具，动作本身就是这张半身像的中心。"]
  },
  {
    id: "framed-belly", familyType: "表情与姿态", branch: "expressions", name: "画框里的大肚奶蛙", aliases: ["画中奶蛙", "巨肚", "画框"],
    caption: "小脑袋露在画框的上缘，一片圆肚皮占满前景。", description: "画面把浅色腹部夸张地放大，两条胳膊落在肚皮上方，身后才露出金色画框。",
    details: ["从原截图中央取出这幅小画，保留了框边与下方的深色小铭牌。铭牌上的字迹在来图中无法辨读。"]
  },
  {
    id: "spirit", familyType: "生物", branch: "creatures", name: "奶灵", aliases: ["奶家新成员奶灵"], provisional: false,
    caption: "三个角度并排展示奶灵悬在空中的样子。", description: "奶灵的下摆像一圈起伏的波浪，两条小胳膊垂在身侧。脚下有影子，与身体隔着一线空白。",
    source: "用户提供的视频号截图，发布账号「可爱小奶蛙」，发布文案含「奶家新成员 奶灵」与「#奶灵」。",
    details: ["左边和中间的形象转向不同方向，都能看到眼睛和嘴。右边的背影露出一整片黄色，没有五官。"]
  },
  {
    id: "omurice", familyType: "食物造型", branch: "objects", name: "奶蛙蛋包饭", aliases: ["蛋包饭", "蛋皮饭", "番茄酱"],
    caption: "蛋皮披在炒饭上，两只小手搭在肚子前。", description: "白盘里的奶蛙有一张立起的圆脸，往后摊开的金黄蛋皮盖住炒饭。番茄酱在蛋皮上画出一道红色曲线。",
    details: ["切开的番茄和西兰花靠着盘边，饭粒和青豆从蛋皮边缘露出来。"]
  },
  {
    id: "mug", familyType: "器物造型", branch: "objects", name: "奶蛙咖啡杯", aliases: ["咖啡杯", "马克杯", "拿铁杯"],
    caption: "黄色杯身有手有脚，杯口露出拉花。", description: "两只绿眼睛嵌在杯沿下面，深色小手扶着浅黄的肚皮。右侧弯起的是杯把，杯中热饮上方升起一缕白汽。",
    details: ["从正面看，杯底的脚趾和肚皮保留了奶蛙站姿的样子。白色背景也衬出了杯耳中间的空隙。"]
  }
];

window.worldEntries = worldPlates.map(plate => ({
  provisional: true,
  source: "用户提供的来图，名称按画面特征暂定。",
  portrait: "assets/world/" + plate.id + ".webp",
  ...plate
}));

window.familyEntries = [...window.members, ...window.worldEntries];
