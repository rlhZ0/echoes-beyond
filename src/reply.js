// Each pair prints as a single letter at the observatory.
export const pages=[
 ['如果有一天，你飞出了银河……','我会记得，第一声呼唤来自地球。'],
 ['天快亮了，雨还没停。','那就把窗边这盏灯，也写进信里吧。'],
 ['你听得懂鲸的歌吗？','还听不懂。我正跟着它学换气。'],
 ['有一天，你也会想家吗？','你教我认的第一颗星，我叫它家。'],
 ['请替我看看，海的那一边。','好。等潮水回来，你就能收到信。'],
 ['要是我们走散了呢？','敲一敲。我记得你教我的节拍。']
].map(([draft,answer])=>({draft,answer}))
export const fallback=pages[0]

