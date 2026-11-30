/* ProSub word data. literary=spoken pairs by word class, verb rules, fixed spellings, and the word-class guide sent to Gemini. Add your own entries freely. */
const LEX={
cats:{
pronouns:'මෙහි=මෙතන|එහි=එතන|මෙහිදී=මෙතනදී|එහිදී=එතනදී|මෙතැන=මෙතන|එතැන=එතන|කොතැන=කොහෙ|කොතැනද=කොහෙද|සෑම=හැම|සියලු=හැම|සියලුම=හැම|සියල්ල=හැමදේම|කිසිදු=කිසිම|කිසිවක්=මොකුත්|කිසිවෙකු=කවුරුවත්|කිසිවෙක්=කවුරුවත්',
adverbs:'බොහෝ=ගොඩක්|බොහොම=හරිම|ඉතා=හරිම|අතිශයින්=හරිම|නැවත=ආයෙත්|නැවතත්=ආයෙත්|පසුව=පස්සේ|පෙර=කලින්|ඉක්මනින්=ඉක්මනට|වහාම=ඉක්මනින්ම|සැබවින්ම=ඇත්තටම|සැබැවින්ම=ඇත්තටම|නිසැකවම=ඇත්තටම|ඒකාන්තයෙන්ම=ඇත්තටම|පමණක්=විතරක්|පමණි=විතරයි|එවිට=එතකොට|ඉක්බිතිව=ඊට පස්සේ|සමග=එක්ක|සමඟ=එක්ක',
conjunctions:'එහෙත්=ඒත්|කෙසේවෙතත්=ඒත්|එබැවින්=ඒ හින්දා|එහෙයින්=ඒ හින්දා|මන්දයත්=මොකද|එසේනම්=එහෙනම්|යැයි=කියලා|කියා=කියලා',
verbs:'ගොස්=ගිහින්|පැමිණ=ඇවිත්|පැමිණියා=ආවා|කීවා=කිව්වා|දුටුවා=දැක්කා|සිතන්න=හිතන්න|සිතුවා=හිතුවා|සිතා=හිතලා|පවසනවා=කියනවා|පැවසුවා=කිව්වා|අවශ්‍යයි=ඕනේ',
nouns:'මුදල්=සල්ලි|මුදල=සල්ලි|නිවස=ගෙදර|නිවසට=ගෙදර|නිවසේ=ගෙදර|ගෘහය=ගෙදර|ආහාර=කෑම|ආහාරය=කෑම|දුරකථනය=ෆෝන් එක|දුරකථන=ෆෝන්|රෝහල=හොස්පිටල් එක|රෝහලට=හොස්පිටල් එකට|වෛද්‍යවරයා=ඩොක්ටර්|වෛද්‍යවරයෙක්=ඩොක්ටර් කෙනෙක්|පාසල=ඉස්කෝලේ|පාසලේ=ඉස්කෝලේ|පාසලට=ඉස්කෝලේට|කාර්යාලය=ඔෆිස් එක|කාර්යාලයේ=ඔෆිස් එකේ|කාර්යාලයට=ඔෆිස් එකට|මිතුරා=යාළුවා|මිතුරෝ=යාළුවෝ|මිතුරිය=යාළුවා|මිතුරන්=යාළුවෝ|උදෑසන=උදේ|රාත්‍රිය=රෑ|රාත්‍රියේ=රෑ|මව=අම්මා|පියා=තාත්තා|දරුවා=ළමයා|දරුවන්=ළමයි',
interjections:'අහෝ=අයියෝ|අපොයි=අම්මෝ'
},
rules:[['(?<=[\\u0D80-\\u0DFF])ේය(?![\\u0D80-\\u0DFF])','ා']],
places:'Seoul=සෝල්|Busan=බුසාන්|Sokcho=සොක්චෝ|Incheon=ඉන්චොන්|Jeju=ජේජු|Korea=කොරියාව|Japan=ජපානය|Tokyo=ටෝකියෝ|China=චීනය|Beijing=බෙයිජිං|India=ඉන්දියාව|Sri Lanka=ශ්‍රී ලංකාව|Colombo=කොළඹ|Kandy=මහනුවර|Galle=ගාල්ල|Jaffna=යාපනය|America=ඇමරිකාව|New York=නිව්යෝක්|Los Angeles=ලොස් ඇන්ජලීස්|London=ලන්ඩන්|England=එංගලන්තය|Paris=පැරිස්|France=ප්‍රංශය|Germany=ජර්මනිය|Italy=ඉතාලිය|Australia=ඕස්ට්‍රේලියාව|Canada=කැනඩාව|Dubai=දුබායි|Singapore=සිංගප්පූරුව|Europe=යුරෝපය|Asia=ආසියාව|Russia=රුසියාව|Thailand=තායිලන්තය',
names:'Kim=කිම්|Lee=ලී|Park=පාක්|Choi=චෝයි|Jung=ජුං|Kang=කං|Cho=චෝ|Yoon=යූන්|Jang=ජෑං|Lim=ලිම්|Han=හාන්|Shin=ෂින්|Seo=සෝ|Nam=නාම්|Moon=මූන්|Song=සෝං|Soo Hyun=සූ හ්යුන්|Woo Suk=වූ සුක්',
pos:`WORD-CLASS RULES (every word class must come out as everyday spoken Sinhala):
NOUNS: use the word people actually say (money→සල්ලි, house→ගෙදර, food→කෑම, phone→ෆෝන් එක); objects and brands use common loanwords written in Sinhala script; abstract nouns become simple spoken phrases.
PROPER NOUNS: person names are transliterated by sound with ONE fixed spelling for the whole file; place names use the established Sinhala spelling (fixed list is given per batch); titles follow the name (Mr. Nam→නාම් මහත්තයා, Teacher Kim→කිම් ටීචර්).
PRONOUNS AND KINSHIP: choose ඔයා/ඔබ/තමුසේ/උඹ, මම/මං, එයා, අපි, එයාලා by relationship; use අම්මා, තාත්තා, අයියා, අක්කා, නංගි, මල්ලි, මාමා, නැන්දා, සීයා, ආච්චි.
VERBS: spoken forms only. Present -නවා; past -ා/-වා/-ුවා; future -නවා/-න්නම්; perfect -ලා තියෙනවා; negative -න්නේ නෑ/-නෑ; imperative -න්න/-පන්; conditional -ොත්; quotative කියලා; connectives -ලා/-ගෙන/ගිහින්/ඇවිත්/අරගෙන; passive becomes active; use conjunct verbs (වැඩේ කරන්න, හිත රිදෙන්න). Never literary endings (-යි, -ති, -ේය, -මි).
ADJECTIVES AND ADVERBS: everyday forms (ගොඩක්, හරිම, ටිකක්, ඉක්මනට, ඇත්තටම, ආයෙත්, කලින්, පස්සේ); degree and manner words match the speaker's tone.
PARTICLES AND POSTPOSITIONS: natural නේ, ද, නේද, තමයි, ඉතින්, එක්ක, ගැන, වගේ, විතරයි, ම, ත්; questions end with ද.
CONJUNCTIONS: ඒත්, හැබැයි, ඒ හින්දා, එතකොට, එහෙනම්, නැත්නම්, කියලා.
INTERJECTIONS AND FILLERS: අයියෝ, අම්මෝ, ආ, හරි, ඉතින්, අනේ; match the emotion.
NUMBERS, TIME, UNITS: digits stay; use උදේ, දහවල්, හවස, රෑ and everyday day/time words.
IDIOMS AND SLANG: replace with the closest natural Sinhala expression, never word by word.`
};
