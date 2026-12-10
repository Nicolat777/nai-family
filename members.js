"use strict";

const entries = [
  ["founder","奶蛙","开创者","《奶家族谱》将侧身站立、双手扶腹的奶蛙列为家族开创者。原图作者称，其他成员的爱好者也多喜爱奶蛙。"],
  ["egg","奶蛋","家族成员","奶蛋身体呈卵形，面部有一对深色圆眼。《奶家族谱》记载，它在部分人气投票中的得票可与奶蛙相较。"],
  ["little","小奶蛙","家族成员","小奶蛙在族谱中以单脚站立、双臂张开的姿态出现。原图作者以表情图的使用情况介绍其流传。"],
  ["mouse","奶鼠","家族成员","奶鼠具有大圆耳和细长的尾。《奶家族谱》称其贪吃，并将它与奶粉并称为“欢喜冤家”。"],
  ["bean","奶豆","家族成员","奶豆体形小而近圆，腹部下缘露出两只短足。"],
  ["dog","奶狗","家族成员","奶狗两耳下垂，颜色较深，常以张口笑的姿态出现。族谱将其性格概括为乐观，并记有它与奶屎的往来。"],
  ["pink","奶粉","家族成员","奶粉通体呈粉色，图鉴肖像采用双手叉腰的站姿。《奶家族谱》称奶粉与奶鼠是“欢喜冤家”。"],
  ["hen","奶鸡","家族成员","奶鸡具有红色鸡冠和扇形尾羽。按《奶家族谱》的设定，奶鸡可以生出奶蛋。"],
  ["cat","奶猫","家族成员","奶猫有一对尖耳，族谱肖像呈蹲姿。原图作者以“比较冷门”和“可爱”评价这一角色。"],
  ["poo","奶屎","家族成员","奶屎通体金黄，身体逐层盘绕，顶部收尖。原图作者形容其受众较小、偏好鲜明。"],
  ["soy","豆奶","家族成员","按奶神教族谱设定，豆奶是奶娃和豆包杂交的产物。其肖像结合了人形面孔、深色短发和奶黄色躯体。"],
  ["rabbit","奶兔","家族成员","奶兔具有两只直立的长耳。现存族谱截图保留了角色名称和肖像，下方说明残缺。"],
  ["fish","奶鱼","家族成员","奶鱼的身体向右上方倾斜，尾鳍伸向左下方。现存族谱截图保留了角色名称及肖像。"],
  ["sigma","西格玛奶娃","家族成员","西格玛奶娃又称奶格玛，以宽肩、圆脸和单手托腮的形象出现。"],
  ["bottle","奶瓶","家族成员","奶瓶身体上窄下宽，体表呈黄色，腹部为奶白色。在奶史_ 的视频《选择奶瓶还是奶蛙？》封面上，奶瓶位于奶蛙左侧。"]
];
const sourcePages = {
  founder: "https://naiwahub.com/zh/memes/ghn-nailongnaiwa-40dd4acd59d0",
  soy: "https://naiwahub.com/zh/assets?character=soy",
  rabbit: "https://naiwahub.com/zh/memes/dot-naiwa-1138",
  bottle: "https://www.bilibili.com/video/BV17vYT6MEdQ/"
};
window.members = entries.map(([id,name,kind,description]) => {
  const extension = ["founder", "rabbit", "bottle"].includes(id) ? "jpg" : "webp";
  return {
    id, name, kind, description, familyType: "家族角色",
    portrait: "assets/portraits/" + id + "." + extension,
    source: sourcePages[id] || "https://milkyfrog.com/"
  };
});
const relationships = {
  egg:["hen","由奶鸡生出"],hen:["egg","可以生出奶蛋"],
  mouse:["pink","与奶粉是欢喜冤家"],pink:["mouse","与奶鼠是欢喜冤家"],
  dog:["poo","爱找奶屎"],poo:["dog","奶狗爱来找它"]
};
