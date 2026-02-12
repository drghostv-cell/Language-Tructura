import { Database } from '../types/entities';

export const db: Database = {
  sentences: [
    {
      id: 's1',
      englishText: 'I have been working here for 3 years.',
      turkishEquivalent: 'Ben 3 yıldır burada çalışıyorum.',
      tense: 'present_perfect_continuous',
      structure: {
        subject: 'I',
        auxiliary: ['have', 'been'],
        verb: 'working',
        location: 'here',
        time_expression: 'for 3 years',
        tense: 'present_perfect_continuous'
      }
    }
  ],
  patterns: [
    {
      id: 'p1',
      code: 'present_perfect_continuous',
      name: 'Present Perfect Continuous',
      formula: 'Subject + have/has + been + verb-ing + location + for/since time'
    }
  ],
  exercises: [
    {
      id: 'e1',
      sentenceId: 's1',
      type: 'order',
      payload: {
        shuffledBlocks: ['I', 'working', 'for 3 years', 'have been', 'here']
      },
      expectedStructure: {
        subject: 'I',
        auxiliary: ['have', 'been'],
        verb: 'working',
        location: 'here',
        time_expression: 'for 3 years',
        tense: 'present_perfect_continuous'
      }
    },
    {
      id: 'e2',
      sentenceId: 's1',
      type: 'transformation',
      payload: {
        promptTr: 'Ben 5 yıldır burada yaşıyorum.'
      },
      expectedStructure: {
        subject: 'I',
        auxiliary: ['have', 'been'],
        verb: 'living',
        location: 'here',
        time_expression: 'for 5 years',
        tense: 'present_perfect_continuous'
      }
    }
  ],
  explanationBlocks: [
    {
      id: 'x1',
      key: 'aux_have_been',
      titleTr: 'Neden have been kullanılır?',
      bodyTr:
        'Bu yapı Present Perfect Continuous tense oluşturur. Geçmişte başlayan ve şu ana kadar devam eden eylemi anlatır.',
      rule: {
        when: 'Süreklilik geçmişten bugüne',
        check: 'have/has + been + V-ing'
      }
    },
    {
      id: 'x2',
      key: 'ing_usage',
      titleTr: 'Neden -ing formu gerekir?',
      bodyTr: 'Continuous anlamı vermek için ana fiil -ing alır: working, living, studying.',
      rule: {
        when: 'Continuous tense',
        check: 'main verb must be verb-ing'
      }
    },
    {
      id: 'x3',
      key: 'for_vs_since',
      titleTr: 'for ve since farkı',
      bodyTr:
        'for bir süreyi belirtir (for 5 years). since belirli bir başlangıç noktası ister (since 2020).',
      rule: {
        when: 'Duration vs starting point',
        check: 'duration => for, starting time => since'
      }
    }
  ],
  userProgress: [],
  userMistakes: []
};
