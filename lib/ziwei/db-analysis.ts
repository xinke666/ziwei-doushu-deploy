/**
 * db-analysis — 知识库论断数据源
 *
 * 供 lib/seo/knowledge.ts 与 /knowledge 路由消费：
 *  - TopicKey            13 个专题维度
 *  - TOPIC_LABEL         专题中文标签
 *  - TOPIC_PALACE_NAME   专题对应宫位名（不含「宫」字，页面会自行拼接）
 *  - STAR_DB             14 主星在各宫位的论断内容
 *
 * STAR_DB 字段与宫位对应关系见 lib/seo/knowledge.ts 的 TOPIC_TO_FIELD。
 * 目前先收录 14 主星的命宫（命格总览）论断；其余宫位字段可后续逐步补全，
 * 未填写的字段在前端会自动跳过（getKnowledge().exists === false）。
 */

export type TopicKey =
  | 'overview'
  | 'personality'
  | 'love'
  | 'career'
  | 'wealth'
  | 'health'
  | 'family'
  | 'children'
  | 'move'
  | 'friends'
  | 'home'
  | 'spirit'
  | 'parents';

export const TOPIC_LABEL: Record<TopicKey, string> = {
  overview:    '命格总览',
  personality: '性格特质',
  love:        '感情婚姻',
  career:      '事业官禄',
  wealth:      '财富财运',
  health:      '健康疾厄',
  family:      '兄弟手足',
  children:    '子女缘分',
  move:        '迁移外出',
  friends:     '交友人际',
  home:        '田宅置业',
  spirit:      '福德心性',
  parents:     '父母长辈',
};

export const TOPIC_PALACE_NAME: Record<TopicKey, string> = {
  overview:    '命',
  personality: '命',
  love:        '夫妻',
  career:      '官禄',
  wealth:      '财帛',
  health:      '疾厄',
  family:      '兄弟',
  children:    '子女',
  move:        '迁移',
  friends:     '交友',
  home:        '田宅',
  spirit:      '福德',
  parents:     '父母',
};

export interface StarContent {
  mingGong: string;
  personality?: string;
  xiongDi?: string;
  fuQi?: string;
  ziNv?: string;
  caiBo?: string;
  jiE?: string;
  qianYi?: string;
  jiaoYou?: string;
  guanLu?: string;
  tianZhai?: string;
  fuDe?: string;
  fuMu?: string;
}

export const STAR_DB: Record<string, StarContent> = {
  '紫微': {
    mingGong:
      '紫微为帝星，化气为尊，主权威与尊贵。坐命者多有领导气场与孤高之气，天生具备统御众人的格局，宜居大平台、任高位、独当一面。需见辅弼、昌曲、魁钺等吉星会照方成大器，否则易流于孤君无辅、刚愎自用。',
  },
  '天机': {
    mingGong:
      '天机为智慧星，化气为善，主机变与谋略。坐命者聪明机灵、心思细密、善于筹谋应变，宜从事策划、顾问、技术、辅佐之职。性多变动、思虑过度，喜静思而不耐久守，逢吉则智计过人，逢煞则机关算尽反误身。',
  },
  '太阳': {
    mingGong:
      '太阳为中天主星、男贵之星，化气为贵，主名誉与公职。坐命者光明磊落、热情慷慨、重视公众形象，利官场、公职与名声。入庙则光辉显达，落陷则劳碌而少回报，男命力强，女命主刚毅独立。',
  },
  '武曲': {
    mingGong:
      '武曲为财帛主星、将星，化气为财，主刚毅果决。坐命者意志坚定、行动果敢、理财能力强，宜实业、金融、军警。性格孤刚，六亲缘较薄，利晚婚，逢禄存、化禄则财气大旺，逢煞忌则因财起争。',
  },
  '天同': {
    mingGong:
      '天同为福德主星，化气为福，主温和与享乐。坐命者性情温和、人缘极佳、注重生活品质，福气深厚而少争心。优点在随和有福，缺点在易安逸怠惰、缺乏开创魄力，需见吉星激发方能成事。',
  },
  '廉贞': {
    mingGong:
      '廉贞为次桃花星，文武兼备，化气为囚，主才艺与情欲。坐命者多才多艺、感情丰富、个性鲜明，宜艺术、政界、设计。逢吉则才华横溢、能屈能伸，逢煞忌则易陷桃花是非与官非牢狱之扰。',
  },
  '天府': {
    mingGong:
      '天府为南斗帝星、守财之库，化气为令，主稳重保守。坐命者品行端正、稳健务实、善守财库，是命盘中的稳定力量，宜管理、财务、行政。优点在持重可靠，缺点在偏于保守、缺少冒险开创之气。',
  },
  '太阴': {
    mingGong:
      '太阴为月亮富贵星、田宅主，化气为富，主阴柔与积蓄。坐命者感情细腻、温柔体贴、感受力强，女命最吉，利不动产与储蓄，宜文艺、服务、内勤。入庙则富贵清雅，落陷则多愁善感、情绪起伏。',
  },
  '贪狼': {
    mingGong:
      '贪狼为桃花欲望星，化气为桃花，主才艺与社交。坐命者多才多艺、社交广阔、欲望旺盛，宜艺术、公关、商业。逢火铃成「火贪」「铃贪」格主暴发，逢吉则八面玲珑，逢煞则易耽于酒色赌博。',
  },
  '巨门': {
    mingGong:
      '巨门为是非口才星，化气为暗，主辩才与口舌。坐命者口才出众、思辨力强、研究心重，宜律师、教师、传媒、口才相关行业。优点在以言立身、明察秋毫，缺点在易招口舌是非、疑心较重。',
  },
  '天相': {
    mingGong:
      '天相为印星、辅佐之臣，化气为印，主忠厚辅佐。坐命者品行端正、忠厚老实、善于协调，重礼节、讲信用，宜幕僚、行政、法务。贵人运佳，逢吉则辅佐有成，惟主见略弱，易随环境与他星而转。',
  },
  '天梁': {
    mingGong:
      '天梁为老人星、荫星，化气为荫，主庇荫与化解。坐命者慈悲善良、正直稳重、逢凶化吉，宜法律、医疗、社工、宗教。优点在老成持重、能荫人荫己，缺点在好管闲事、易显孤高与说教之气。',
  },
  '七杀': {
    mingGong:
      '七杀为上将之星，化气为肃杀，主孤独与开创。坐命者刚毅果决、勇于冒险、行动力极强，宜军警、创业、竞争性行业，一生逆风而行、越挫越勇。性格刚烈孤峭，六亲缘薄，逢吉则将才显赫，逢煞则起伏剧烈。',
  },
  '破军': {
    mingGong:
      '破军为破坏创新之星，化气为耗，主变动与开拓。坐命者勇于突破、不惧改变、敢走别人没走过的路，宜技术专长与开创型事业。一生变动较大、六亲缘较薄，逢吉则破旧立新、独创格局，逢煞则耗损动荡难安。',
  },
};
