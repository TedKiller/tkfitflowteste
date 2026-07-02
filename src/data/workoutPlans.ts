import { WeeklyWorkoutPlan, FemaleWorkoutPlan, ForceVector, MuscleGroup } from '../types';

export const weeklyWorkoutPlans: WeeklyWorkoutPlan[] = [
  {
    id: 'plan_iniciante',
    level: 'Iniciante',
    name: 'Adaptação',
    frequency: '3 dias por semana',
    focus: 'Aprender a execução correta, preparar articulações e construir força base.',
    split: 'Full Body (Corpo Todo) – Segunda, Quarta e Sexta.',
    warmup: '10 min de esteira/bike leve + mobilidade de ombros e quadril.',
    sessions: [
      {
        dayOrName: 'Treino Único (Full Body)',
        exercises: [
          { name: 'Leg Press 45º', series: 3, reps: '12 a 15 repetições' },
          { name: 'Puxada Frontal na polia', series: 3, reps: '12 a 15 repetições' },
          { name: 'Supino Reto na máquina ou com halteres', series: 3, reps: '12 a 15 repetições' },
          { name: 'Desenvolvimento na máquina', series: 3, reps: '12 repetições' },
          { name: 'Rosca Direta na polia baixa + Tríceps no pulley', series: 3, reps: '12 repetições cada' },
          { name: 'Prancha abdominal', series: 3, reps: '30 a 45 segundos' },
        ],
      },
    ],
  },
  {
    id: 'plan_intermediario',
    level: 'Intermediário',
    name: 'Hipertrofia',
    frequency: '4 dias por semana',
    focus: 'Aumentar a carga progressivamente e dividir grupos musculares.',
    split: 'Superior (A) / Inferior (B) – Seg (A), Ter (B), Qui (A), Sex (B).',
    sessions: [
      {
        dayOrName: 'Treino A (Superiores)',
        exercises: [
          { name: 'Supino Reto', series: 4, reps: '8-10' },
          { name: 'Remada Curvada', series: 4, reps: '8-12' },
          { name: 'Desenvolvimento halteres', series: 3, reps: '10' },
          { name: 'Puxada Alta fechada', series: 3, reps: '10-12' },
          { name: 'Rosca Martelo', series: 3, reps: '12' },
          { name: 'Tríceps Testa', series: 3, reps: '12' },
        ],
      },
      {
        dayOrName: 'Treino B (Inferiores e Core)',
        exercises: [
          { name: 'Agachamento Livre/Smith', series: 4, reps: '8-10' },
          { name: 'Leg Press 45º', series: 3, reps: '10-12' },
          { name: 'Cadeira Extensora', series: 3, reps: '12-15' },
          { name: 'Cadeira Flexora', series: 3, reps: '12-15' },
          { name: 'Panturrilha sentado', series: 4, reps: '15' },
          { name: 'Abdominal supra', series: 4, reps: '15-20' },
        ],
      },
    ],
  },
  {
    id: 'plan_avancado',
    level: 'Avançado',
    name: 'Isolamento e Volume',
    frequency: '5 a 6 dias por semana',
    focus: 'Máximo recrutamento e técnicas de intensidade (falha/drop-sets).',
    split: 'PPL (Push, Pull, Legs).',
    sessions: [
      {
        dayOrName: 'Treino A (Push)',
        exercises: [
          { name: 'Supino Inclinado', series: 4, reps: '8-10' },
          { name: 'Crossover', series: 4, reps: '10-12' },
          { name: 'Desenvolvimento Militar', series: 4, reps: '8-10' },
          { name: 'Elevação Lateral', series: 4, reps: '12-15' },
          { name: 'Tríceps Francês', series: 3, reps: '10-12' },
        ],
      },
      {
        dayOrName: 'Treino B (Pull)',
        exercises: [
          { name: 'Barra Fixa/Puxada Alta', series: 4, reps: '8-10' },
          { name: 'Remada Serrote', series: 4, reps: '10' },
          { name: 'Crucifixo Invertido', series: 3, reps: '12-15' },
          { name: 'Rosca Direta W', series: 4, reps: '8-10' },
          { name: 'Rosca Scott', series: 3, reps: '10-12' },
        ],
      },
      {
        dayOrName: 'Treino C (Legs)',
        exercises: [
          { name: 'Agachamento Livre', series: 4, reps: '8-10' },
          { name: 'Stiff', series: 4, reps: '10' },
          { name: 'Afundo com halteres', series: 3, reps: '10 cada' },
          { name: 'Cadeira Extensora', series: 4, reps: '12 + drop-set na última' },
          { name: 'Panturrilha em pé', series: 4, reps: '15-20' },
        ],
      },
    ],
  },
];

// ============================================================================
// TREINOS FEMININOS — CATEGORIZAÇÃO CIENTÍFICA COM VETORES DE FORÇA
// ============================================================================

export const femaleWorkoutPlans: FemaleWorkoutPlan[] = [
  // ====================================================================
  // 1. FOCO GLÚTEO MÁXIMO — VETOR HORIZONTAL
  // ====================================================================
  {
    id: 'female_gluteo_maximo',
    objective: 'Foco Glúteos',
    name: '🍑 Glúteo Máximo — Vetor Horizontal',
    focus: 'Hipertrofia do Glúteo Máximo com exercícios de vetor de força horizontal. O Hip Thrust e a Elevação Pélvica são os mais eficientes para ativar o glúteo máximo segundo a EMG (eletromiografia).',
    guidelines: 'Priorize carga progressiva. Anote sempre a carga usada no Hip Thrust — é o exercício com maior potencial de evolução de 1RM para glúteos. Mantenha a contração por 2 segundos no topo de cada repetição.',
    icon: '🍑',
    sessions: [
      {
        name: 'Treino A — Glúteo Máximo (Pesado)',
        exercises: [
          {
            name: 'Hip Thrust com Barra',
            series: 4, reps: '8-10',
            type: 'força',
            forceVector: ForceVector.Horizontal,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 120,
            rpeSuggested: 8,
            peakContractionTip: 'Segure 2 segundos no topo, apertando os glúteos com força máxima. Não hiperextenda a lombar.'
          },
          {
            name: 'Elevação Pélvica com Barra (Pés elevados)',
            series: 4, reps: '10-12',
            type: 'força',
            forceVector: ForceVector.Horizontal,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 90,
            rpeSuggested: 7,
            peakContractionTip: 'Mantenha os pés elevados num banco para aumentar a amplitude. Contraia no topo por 2 segundos.'
          },
          {
            name: 'Agachamento Sumô com Halter',
            series: 3, reps: '12-15',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            secondaryMuscle: MuscleGroup.Quadriceps,
            restSeconds: 90,
            rpeSuggested: 7,
            peakContractionTip: 'Pés bem abertos, joelhos para fora. Aperte os glúteos ao subir.'
          },
          {
            name: 'Kickback na Polia (Glúteo Coice)',
            series: 3, reps: '12 cada perna',
            type: 'força',
            forceVector: ForceVector.ExtensaoQuadril,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 60,
            rpeSuggested: 7,
            peakContractionTip: 'Não chute para trás. Empurre com o calcanhar e segure o pico por 1 segundo.'
          },
          {
            name: 'Prancha com Elevação de Perna',
            series: 3, reps: '12 cada lado',
            type: 'força',
            forceVector: ForceVector.ExtensaoQuadril,
            primaryMuscle: MuscleGroup.Core,
            secondaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 60,
            rpeSuggested: 6,
            peakContractionTip: 'Mantenha o quadril estável e eleve a perna esticada, apertando o glúteo no topo.'
          },
        ],
      },
      {
        name: 'Treino B — Glúteo Máximo (Metabólico)',
        exercises: [
          {
            name: 'Elevação Pélvica Unilateral (sem peso)',
            series: 3, reps: '15 cada perna',
            type: 'força',
            forceVector: ForceVector.Horizontal,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 60,
            rpeSuggested: 7,
            peakContractionTip: 'Uma perna estendida no ar. Foque na contração do glúteo que está trabalhando.'
          },
          {
            name: 'Hip Thrust na Máquina Smith',
            series: 4, reps: '12-15 (drop-set na última)',
            type: 'força',
            forceVector: ForceVector.Horizontal,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 90,
            rpeSuggested: 8,
            peakContractionTip: 'Na última série, reduza 30% do peso e faça mais 8 reps imediatamente (drop-set).'
          },
          {
            name: 'Extensão de Quadril no Solo (Quatro Apoios)',
            series: 3, reps: '15 cada perna',
            type: 'força',
            forceVector: ForceVector.ExtensaoQuadril,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 45,
            rpeSuggested: 6,
            peakContractionTip: 'Empurre o pé para o teto com o joelho a 90 graus. Segure 1 segundo no pico.'
          },
          {
            name: 'Agachamento no Smith (pés à frente)',
            series: 3, reps: '10-12',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            secondaryMuscle: MuscleGroup.Quadriceps,
            restSeconds: 90,
            rpeSuggested: 7,
            peakContractionTip: 'Pés bem à frente da barra. Desça até 90 graus e empurre com os calcanhares.'
          },
        ],
      },
    ],
  },

  // ====================================================================
  // 2. FOCO COXAS (QUADRÍCEPS + GLÚTEO) — VETOR VERTICAL
  // ====================================================================
  {
    id: 'female_coxas_vertical',
    objective: 'Foco Coxas',
    name: '🦵 Coxas e Glúteos — Vetor Vertical',
    focus: 'Hipertrofia equilibrada de quadríceps e glúteos com exercícios de vetor vertical. Agachamentos e leg press são a base para coxas definidas e arredondadas.',
    guidelines: 'Foco em amplitude completa de movimento. Desça até pelo menos 90 graus nos agachamentos. A amplitude é mais importante que a carga para desenvolvimento das coxas.',
    icon: '🦵',
    sessions: [
      {
        name: 'Treino A — Quadríceps Dominante',
        exercises: [
          {
            name: 'Agachamento Búlgaro com Halteres',
            series: 4, reps: '10-12 cada perna',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.Quadriceps,
            secondaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 90,
            rpeSuggested: 8,
            peakContractionTip: 'Tronco levemente inclinado à frente para mais glúteo, ou reto para mais quadríceps.'
          },
          {
            name: 'Leg Press 45º (Pés Baixos e Próximos)',
            series: 4, reps: '10-12',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.Quadriceps,
            restSeconds: 90,
            rpeSuggested: 8,
            peakContractionTip: 'Pés baixos na plataforma = mais quadríceps. Não trave os joelhos no topo.'
          },
          {
            name: 'Cadeira Extensora',
            series: 3, reps: '12-15 (pausa de 2s no topo)',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.Quadriceps,
            restSeconds: 60,
            rpeSuggested: 7,
            peakContractionTip: 'Segure 2 segundos com a perna estendida, contraindo o quadríceps ao máximo.'
          },
          {
            name: 'Afundo Caminhando',
            series: 3, reps: '12 cada perna',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.Quadriceps,
            secondaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 90,
            rpeSuggested: 7,
            peakContractionTip: 'Passos longos = mais glúteo. Passos curtos = mais quadríceps.'
          },
          {
            name: 'Panturrilha no Leg Press',
            series: 4, reps: '15-20',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.Panturrilha,
            restSeconds: 45,
            rpeSuggested: 7,
            peakContractionTip: 'Amplitude máxima. Desça até esticar completamente e suba na ponta dos pés.'
          },
        ],
      },
      {
        name: 'Treino B — Glúteo Dominante (Vertical)',
        exercises: [
          {
            name: 'Agachamento Livre (Profundo)',
            series: 4, reps: '8-10',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            secondaryMuscle: MuscleGroup.Quadriceps,
            restSeconds: 120,
            rpeSuggested: 8,
            peakContractionTip: 'Desça o máximo que sua mobilidade permitir. O glúteo ativa mais abaixo da paralela.'
          },
          {
            name: 'Leg Press 45º (Pés Altos e Afastados)',
            series: 4, reps: '10-12',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            secondaryMuscle: MuscleGroup.Posteriores,
            restSeconds: 90,
            rpeSuggested: 7,
            peakContractionTip: 'Pés altos na plataforma = mais glúteo e posterior. Desça bem fundo.'
          },
          {
            name: 'Afundo Reverso',
            series: 3, reps: '10 cada perna',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            secondaryMuscle: MuscleGroup.Quadriceps,
            restSeconds: 60,
            rpeSuggested: 7,
            peakContractionTip: 'Passo para trás mantendo o tronco ereto. Mais seguro que o afundo frontal.'
          },
          {
            name: 'Cadeira Flexora',
            series: 3, reps: '12-15',
            type: 'força',
            forceVector: ForceVector.ExtensaoQuadril,
            primaryMuscle: MuscleGroup.Posteriores,
            restSeconds: 60,
            rpeSuggested: 7,
            peakContractionTip: 'Desça controladamente (fase excêntrica de 3 segundos). Não deixe o peso bater.'
          },
        ],
      },
    ],
  },

  // ====================================================================
  // 3. FOCO POSTERIORES — EXTENSÃO DE QUADRIL
  // ====================================================================
  {
    id: 'female_posteriores',
    objective: 'Foco Glúteos',
    name: '🔥 Posteriores e Glúteos — Extensão de Quadril',
    focus: 'Desenvolvimento dos isquiotibiais e porção inferior do glúteo máximo. O Stiff e o Levantamento Terra Romeno são exercícios essenciais para a "linha da coxa" e elevação natural do glúteo.',
    guidelines: 'Sinta o alongamento dos posteriores na fase excêntrica (descida). Use a escala RPE para controlar a intensidade — o posterior da coxa é suscetível a lesões com carga excessiva.',
    icon: '🔥',
    sessions: [
      {
        name: 'Treino A — Posteriores + Glúteo Inferior',
        exercises: [
          {
            name: 'Stiff com Barra',
            series: 4, reps: '10-12',
            type: 'força',
            forceVector: ForceVector.ExtensaoQuadril,
            primaryMuscle: MuscleGroup.Posteriores,
            secondaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 90,
            rpeSuggested: 7,
            peakContractionTip: 'Desça até sentir um forte alongamento nos posteriores. Empurre o quadril para trás (não curve as costas).'
          },
          {
            name: 'Levantamento Terra Romeno com Halteres',
            series: 4, reps: '10-12',
            type: 'força',
            forceVector: ForceVector.ExtensaoQuadril,
            primaryMuscle: MuscleGroup.Posteriores,
            secondaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 90,
            rpeSuggested: 8,
            peakContractionTip: 'Halteres rentes ao corpo. Sinta a carga nos posteriores, não na lombar.'
          },
          {
            name: 'Mesa Flexora (Deitada)',
            series: 3, reps: '12-15',
            type: 'força',
            forceVector: ForceVector.ExtensaoQuadril,
            primaryMuscle: MuscleGroup.Posteriores,
            restSeconds: 60,
            rpeSuggested: 7,
            peakContractionTip: 'Mantenha o quadril no banco. Contraia por 1 segundo quando as pernas estiverem flexionadas.'
          },
          {
            name: 'Good Morning com Barra',
            series: 3, reps: '10-12',
            type: 'força',
            forceVector: ForceVector.ExtensaoQuadril,
            primaryMuscle: MuscleGroup.Posteriores,
            secondaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 90,
            rpeSuggested: 6,
            peakContractionTip: 'Barra nas costas, flexione o tronco à frente com joelhos levemente flexionados.'
          },
          {
            name: 'Elevação Pélvica no Banco (sem peso)',
            series: 3, reps: '15-20',
            type: 'força',
            forceVector: ForceVector.Horizontal,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 60,
            rpeSuggested: 6,
            peakContractionTip: 'Finalize com volume alto e foco na contração. Sinta o glúteo "queimar".'
          },
        ],
      },
    ],
  },

  // ====================================================================
  // 4. FOCO GLÚTEO MÉDIO E MÍNIMO — ABDUÇÃO
  // ====================================================================
  {
    id: 'female_gluteo_medio',
    objective: 'Glúteo Médio',
    name: '🎯 Glúteo Médio e Mínimo — Abdução',
    focus: 'O glúteo médio é responsável pela "curvatura lateral" do quadril e pela estabilidade do joelho. Treinar abdução é essencial para arredondar o quadril e prevenir lesões.',
    guidelines: 'Use cargas moderadas com contração de pico de 2 segundos. O glúteo médio responde bem a séries mais longas (12-20 reps). Foque na sensação, não na carga.',
    icon: '🎯',
    sessions: [
      {
        name: 'Treino A — Abdutores e Estabilidade',
        exercises: [
          {
            name: 'Cadeira Abdutora',
            series: 4, reps: '15-20 (contração de 2s)',
            type: 'força',
            forceVector: ForceVector.Abducao,
            primaryMuscle: MuscleGroup.GluteoMedio,
            restSeconds: 60,
            rpeSuggested: 7,
            peakContractionTip: '⭐ SEGURE 2 SEGUNDOS com as pernas abertas no pico da contração. Esse é o exercício-chave para glúteo médio.'
          },
          {
            name: 'Abdução em Pé na Polia Baixa',
            series: 3, reps: '12-15 cada perna',
            type: 'força',
            forceVector: ForceVector.Abducao,
            primaryMuscle: MuscleGroup.GluteoMedio,
            restSeconds: 60,
            rpeSuggested: 7,
            peakContractionTip: 'Segure a estrutura da polia para estabilidade. Abdução controlada, sem impulso.'
          },
          {
            name: 'Abdução Lateral Deitada (Clamshell)',
            series: 3, reps: '15-20 cada lado',
            type: 'força',
            forceVector: ForceVector.Abducao,
            primaryMuscle: MuscleGroup.GluteoMedio,
            restSeconds: 45,
            rpeSuggested: 6,
            peakContractionTip: 'Pés juntos, abra os joelhos como uma concha. Use elástico para dificultar.'
          },
          {
            name: 'Agachamento com Elástico nos Joelhos',
            series: 3, reps: '12-15',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.GluteoMedio,
            secondaryMuscle: MuscleGroup.Quadriceps,
            restSeconds: 60,
            rpeSuggested: 6,
            peakContractionTip: 'Empurre os joelhos para fora contra o elástico durante todo o movimento.'
          },
          {
            name: 'Passada Lateral com Elástico (Monster Walk)',
            series: 3, reps: '12 cada lado',
            type: 'força',
            forceVector: ForceVector.Abducao,
            primaryMuscle: MuscleGroup.GluteoMedio,
            restSeconds: 45,
            rpeSuggested: 6,
            peakContractionTip: 'Agachada com elástico nos tornozelos. Passos laterais amplos, mantendo tensão no elástico.'
          },
        ],
      },
    ],
  },

  // ====================================================================
  // 5. HIIT FEMININO — EMAGRECIMENTO COM ÊNFASE EM INFERIORES
  // ====================================================================
  {
    id: 'female_perder_peso',
    objective: 'Perder Peso',
    name: '⚡ Emagrecimento HIIT (Foco Inferior)',
    focus: 'Alta intensidade com circuitos metabólicos que priorizam pernas e glúteos. Queima calórica máxima com preservação da massa muscular dos membros inferiores.',
    guidelines: 'Intervalos curtos entre exercícios (15-30s). Mantenha a frequência cardíaca elevada. Hidrate-se bem. Ideal fazer 3-4x por semana alternando com os treinos de força.',
    icon: '⚡',
    sessions: [
      {
        name: 'Circuito Metabólico A (Foco Pernas e Core)',
        exercises: [
          {
            name: 'Agachamento com Salto',
            series: 4, reps: '45s ativo / 15s descanso',
            type: 'cardio',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.Quadriceps,
            secondaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 15,
            rpeSuggested: 9,
            peakContractionTip: 'Explosão máxima no salto. Amorteça a queda com os joelhos flexionados.'
          },
          {
            name: 'Leg Press 45º (Pés Altos)',
            series: 4, reps: '12-15',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 45,
            rpeSuggested: 7,
            peakContractionTip: 'Pés altos na plataforma para enfatizar glúteos.'
          },
          {
            name: 'Kettlebell Swing',
            series: 4, reps: '15-20',
            type: 'cardio',
            forceVector: ForceVector.ExtensaoQuadril,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            secondaryMuscle: MuscleGroup.Posteriores,
            restSeconds: 30,
            rpeSuggested: 8,
            peakContractionTip: 'Potência vem do quadril, não dos braços. Aperte os glúteos no topo.'
          },
          {
            name: 'Cadeira Abdutora',
            series: 3, reps: '15-20',
            type: 'força',
            forceVector: ForceVector.Abducao,
            primaryMuscle: MuscleGroup.GluteoMedio,
            restSeconds: 45,
            rpeSuggested: 7,
            peakContractionTip: 'Contração de pico rápida. Mantenha o ritmo elevado.'
          },
          {
            name: 'Prancha com Toques no Ombro',
            series: 3, reps: '40s ativo',
            type: 'força',
            primaryMuscle: MuscleGroup.Core,
            restSeconds: 30,
            rpeSuggested: 7,
            peakContractionTip: 'Quadril estável, abdômen contraído. Toque os ombros alternadamente.'
          },
        ],
      },
      {
        name: 'Circuito Metabólico B (Foco Superiores e Cardio)',
        exercises: [
          {
            name: 'Burpees',
            series: 4, reps: '30s ativo / 15s descanso',
            type: 'cardio',
            primaryMuscle: MuscleGroup.Core,
            restSeconds: 15,
            rpeSuggested: 9,
            peakContractionTip: 'Movimento completo: agachar, flexão, salto. Intensidade máxima.'
          },
          {
            name: 'Remada Curvada com Halteres',
            series: 4, reps: '12-15',
            type: 'força',
            primaryMuscle: MuscleGroup.Superiores,
            restSeconds: 45,
            rpeSuggested: 7,
            peakContractionTip: 'Puxe os cotovelos para trás, apertando as escápulas.'
          },
          {
            name: 'Mountain Climbers',
            series: 4, reps: '40s ativo',
            type: 'cardio',
            primaryMuscle: MuscleGroup.Core,
            restSeconds: 15,
            rpeSuggested: 8,
            peakContractionTip: 'Velocidade alta, joelhos ao peito alternadamente.'
          },
          {
            name: 'Desenvolvimento com Halteres',
            series: 3, reps: '12-15',
            type: 'força',
            primaryMuscle: MuscleGroup.Superiores,
            restSeconds: 45,
            rpeSuggested: 7,
            peakContractionTip: 'Empurre acima da cabeça sem hiperextender a lombar.'
          },
          {
            name: 'Esteira HIIT (Tiros)',
            series: 1, reps: '15 min (1min correndo / 1min andando)',
            type: 'cardio',
            restSeconds: 0,
            rpeSuggested: 8,
            peakContractionTip: 'Nos tiros, dê tudo de si. Na caminhada, recupere o fôlego.'
          },
        ],
      },
    ],
  },

  // ====================================================================
  // 6. FUNCIONAL — SAÚDE E MOBILIDADE
  // ====================================================================
  {
    id: 'female_saude',
    objective: 'Melhorar Saúde',
    name: '🧘 Condicionamento Funcional',
    focus: 'Mobilidade articular, fortalecimento da lombar/core, peso corporal e cardio leve. Ideal para iniciantes ou quem busca qualidade de vida.',
    guidelines: 'Foco na execução, respiração e amplitude de movimento. Sem pressa e sem excesso de carga. Respeite os limites do corpo.',
    icon: '🧘',
    sessions: [
      {
        name: 'Treino Funcional (Corpo Todo)',
        exercises: [
          {
            name: 'Alongamentos Dinâmicos (Gato-Vaca, Rotação Torácica)',
            series: 1, reps: '5-8 minutos',
            type: 'mobilidade',
            primaryMuscle: MuscleGroup.Core,
            restSeconds: 0,
            rpeSuggested: 3,
            peakContractionTip: 'Respire profundamente. Movimentos lentos e controlados.'
          },
          {
            name: 'Agachamento com Peso Corporal',
            series: 3, reps: '12-15',
            type: 'força',
            forceVector: ForceVector.Vertical,
            primaryMuscle: MuscleGroup.Quadriceps,
            secondaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 60,
            rpeSuggested: 5,
            peakContractionTip: 'Postura ereta, peso nos calcanhares. Desça devagar (3 segundos).'
          },
          {
            name: 'Remada no TRX ou Elástico',
            series: 3, reps: '12-15',
            type: 'força',
            primaryMuscle: MuscleGroup.Superiores,
            restSeconds: 60,
            rpeSuggested: 5,
            peakContractionTip: 'Puxe apertando as escápulas. Mantenha o corpo reto.'
          },
          {
            name: 'Ponte de Glúteos (Sem peso)',
            series: 3, reps: '15-20',
            type: 'força',
            forceVector: ForceVector.Horizontal,
            primaryMuscle: MuscleGroup.GluteoMaximo,
            restSeconds: 45,
            rpeSuggested: 5,
            peakContractionTip: 'Contraia os glúteos no topo por 2 segundos. Ótimo para ativar antes de caminhar.'
          },
          {
            name: 'Perdigueiro (Bird-Dog)',
            series: 3, reps: '10 cada lado',
            type: 'força',
            primaryMuscle: MuscleGroup.Core,
            restSeconds: 45,
            rpeSuggested: 4,
            peakContractionTip: 'Braço e perna opostos estendidos. Mantenha 2 segundos no pico.'
          },
          {
            name: 'Caminhada Rápida / Elíptico',
            series: 1, reps: '20-30 minutos',
            type: 'cardio',
            restSeconds: 0,
            rpeSuggested: 4,
            peakContractionTip: 'Ritmo confortável. Mantenha uma velocidade que permita conversar.'
          },
        ],
      },
    ],
  },
];
