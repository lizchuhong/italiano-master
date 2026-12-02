/* Accepted variants for the existing exercise prompts, keyed by lesson and step. */
window.AnswerAlternatives = {
  'L2:b1-q1': ['un'],
  'L2:b1-q2': ['uno'],
  'L2:b1-q3': ["un'"],
  'L2:b1-q4': ['una'],
  'L2:b1-q5': ['un'],
  'L3:b1-q2': ['comincia'],
  'L5:b1-q1': ['a un', 'in un'],
  'L5:b1-q2': ['da un'],
  'L5:b1-q3': ['a una'],
  'L5:b1-q4': ['a una'],
  'L8:b1-q2': ['hai visitato', 'abbiamo visitato', 'hanno visitato', 'ha visitato', 'avete visitato'],
  'L9:b3-q1': ['di un'],
  'L11:b3-q1': ['Dica', 'Dica pure'],
  'L12:b1-q1': ['nel quale'],
  'L15:b1-q3': ['compreso'],
};
for (const [key, drill] of Object.entries(window.ItalianDepth?.['answers-extra'] || {})) {
  if (drill.alternatives?.length) window.AnswerAlternatives[key]=drill.alternatives;
}
