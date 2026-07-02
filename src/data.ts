import { Gender, TrainingLocation, Goal, ActivityLevel, UserProfile, Workout, Meal, Post } from './types';

export const defaultProfile: UserProfile = {
  name: 'Alex Johnson',
  gender: Gender.Masculino,
  location: TrainingLocation.Academia,
  goal: Goal.GanharMassa,
  age: 28,
  weight: 72.3,
  targetWeight: 75,
  height: 175,
  activityLevel: ActivityLevel.ModeramenteAtivo,
  level: 42,
  xp: 3450,
  xpNextLevel: 5000,
  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
};

export const defaultWorkouts: Workout[] = [
  {
    id: 'w_acad_segunda',
    name: 'Segunda-feira (Peito e Tríceps)',
    location: TrainingLocation.Academia,
    duration: 45,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'a_seg_1', name: 'Supino Reto', series: 4, reps: '10', completed: false, intensity: 'Alta', duration: '10 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80', description: 'Essencial para o desenvolvimento da parte superior do peito.' },
      { id: 'a_seg_2', name: 'Supino Inclinado com Halteres', series: 3, reps: '12', completed: false, intensity: 'Alta', duration: '8 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80', description: 'Foco na porção clavicular (superior) do peitoral.' },
      { id: 'a_seg_3', name: 'Tríceps Pulley', series: 4, reps: '12-15', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600&auto=format&fit=crop&q=80', description: 'Isolamento do tríceps usando a polia.' },
    ],
  },
  {
    id: 'w_acad_terca',
    name: 'Terça-feira (Costas e Bíceps)',
    location: TrainingLocation.Academia,
    duration: 45,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'a_ter_1', name: 'Puxada Frontal', series: 4, reps: '10-12', completed: false, intensity: 'Alta', duration: '10 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?w=600&auto=format&fit=crop&q=80', description: 'Excelente para a largura das costas.' },
      { id: 'a_ter_2', name: 'Remada Curvada', series: 3, reps: '10', completed: false, intensity: 'Alta', duration: '8 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop&q=80', description: 'Focado na espessura das costas.' },
      { id: 'a_ter_3', name: 'Rosca Direta', series: 4, reps: '12', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80', description: 'Clássico para o desenvolvimento do bíceps.' },
    ],
  },
  {
    id: 'w_acad_quarta',
    name: 'Quarta-feira (Pernas)',
    location: TrainingLocation.Academia,
    duration: 50,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'a_qua_1', name: 'Agachamento Livre', series: 4, reps: '10', completed: false, intensity: 'Alta', duration: '12 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1567598508481-65985588ce2a?w=600&auto=format&fit=crop&q=80', description: 'O rei dos exercícios de perna.' },
      { id: 'a_qua_2', name: 'Leg Press', series: 3, reps: '12', completed: false, intensity: 'Alta', duration: '10 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80', description: 'Foco no quadríceps com maior segurança.' },
      { id: 'a_qua_3', name: 'Cadeira Extensora', series: 3, reps: '15', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80', description: 'Isolamento máximo do quadríceps.' },
    ],
  },
  {
    id: 'w_acad_quinta',
    name: 'Quinta-feira (Ombros e Abdômen)',
    location: TrainingLocation.Academia,
    duration: 40,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'a_qui_1', name: 'Desenvolvimento com Halteres', series: 4, reps: '10', completed: false, intensity: 'Alta', duration: '10 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&auto=format&fit=crop&q=80', description: 'Desenvolvimento focado na porção anterior e medial.' },
      { id: 'a_qui_2', name: 'Elevação Lateral', series: 4, reps: '15', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80', description: 'Essencial para a largura dos ombros.' },
      { id: 'a_qui_3', name: 'Abdominal na Máquina', series: 3, reps: '15-20', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&auto=format&fit=crop&q=80', description: 'Trabalho focado no reto abdominal com carga.' },
    ],
  },
  {
    id: 'w_acad_sexta',
    name: 'Sexta-feira (Braços)',
    location: TrainingLocation.Academia,
    duration: 40,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'a_sex_1', name: 'Rosca Scott', series: 3, reps: '10-12', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80', description: 'Foco no pico do bíceps.' },
      { id: 'a_sex_2', name: 'Tríceps Testa', series: 3, reps: '10-12', completed: false, intensity: 'Alta', duration: '8 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600&auto=format&fit=crop&q=80', description: 'Trabalha as cabeças principais do tríceps.' },
      { id: 'a_sex_3', name: 'Rosca Martelo', series: 3, reps: '12', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?w=600&auto=format&fit=crop&q=80', description: 'Trabalho do braquial para braços mais espessos.' },
    ],
  },
  {
    id: 'w_acad_sabado',
    name: 'Sábado (Posterior e Glúteos)',
    location: TrainingLocation.Academia,
    duration: 45,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'a_sab_1', name: 'Stiff', series: 4, reps: '10-12', completed: false, intensity: 'Alta', duration: '10 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=600&auto=format&fit=crop&q=80', description: 'Excelente para os isquiotibiais e glúteos.' },
      { id: 'a_sab_2', name: 'Mesa Flexora', series: 4, reps: '12-15', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop&q=80', description: 'Isolamento máximo do posterior de coxa.' },
      { id: 'a_sab_3', name: 'Elevação Pélvica com Barra', series: 4, reps: '12', completed: false, intensity: 'Alta', duration: '10 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80', description: 'Foco total na contração dos glúteos.' },
    ],
  },
  {
    id: 'w_acad_domingo',
    name: 'Domingo (Descanso)',
    location: TrainingLocation.Academia,
    duration: 0,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'a_dom_1', name: 'Descanso Total', series: 1, reps: '1', completed: false, intensity: 'Baixa', duration: '0 min', location: TrainingLocation.Academia, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=80', description: 'Dia reservado para descanso e recuperação.' }
    ],
  },
  {
    id: 'w_casa_segunda',
    name: 'Segunda-feira (Empurrar)',
    location: TrainingLocation.Casa,
    duration: 35,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'c_seg_1', name: 'Flexão de braço tradicional', series: 3, reps: '10-15', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&auto=format&fit=crop&q=80', description: 'Mantenha o corpo reto e desça até o peito quase tocar o chão.' },
      { id: 'c_seg_2', name: 'Flexão declinada', series: 3, reps: '10-12', completed: false, intensity: 'Alta', duration: '8 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600&auto=format&fit=crop&q=80', description: 'Pés elevados em uma cadeira ou sofá. Maior foco na parte superior do peito.' },
      { id: 'c_seg_3', name: 'Flexão diamante', series: 3, reps: '8-12', completed: false, intensity: 'Alta', duration: '8 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80', description: 'Mãos juntas formando um diamante sob o peito. Foco intenso nos tríceps.' },
      { id: 'c_seg_4', name: 'Mergulho na cadeira', series: 3, reps: '10-15', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80', description: 'Use uma cadeira firme. Desça controladamente flexionando os cotovelos a 90 graus.' }
    ],
  },
  {
    id: 'w_casa_terca',
    name: 'Terça-feira (Puxar)',
    location: TrainingLocation.Casa,
    duration: 30,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'c_ter_1', name: 'Remada invertida na mesa', series: 3, reps: '8-12', completed: false, intensity: 'Alta', duration: '10 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?w=600&auto=format&fit=crop&q=80', description: 'Use uma mesa firme. Puxe o peito em direção à borda inferior da mesa.' },
      { id: 'c_ter_2', name: 'Superman isométrico', series: 3, reps: '30-45s', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=600&auto=format&fit=crop&q=80', description: 'Deitado de bruços, eleve braços e pernas simultaneamente e segure a posição.' },
      { id: 'c_ter_3', name: 'Deslizamento de bruços', series: 3, reps: '10', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop&q=80', description: 'Use uma toalha no piso liso. Deslize o corpo puxando com as costas/braços.' },
      { id: 'c_ter_4', name: 'Isometria de bíceps na perna', series: 3, reps: '30s', completed: false, intensity: 'Baixa', duration: '5 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80', description: 'Puxe a própria perna fazendo força contrária para ativar os bíceps.' }
    ],
  },
  {
    id: 'w_casa_quarta',
    name: 'Quarta-feira (Mobilidade)',
    location: TrainingLocation.Casa,
    duration: 40,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'c_qua_1', name: 'Caminhada leve', series: 1, reps: '30 min', completed: false, intensity: 'Baixa', duration: '30 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&auto=format&fit=crop&q=80', description: 'Caminhada em ritmo confortável para recuperação ativa e circulação.' },
      { id: 'c_qua_2', name: 'Rotação de tronco', series: 2, reps: '15', completed: false, intensity: 'Baixa', duration: '5 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=80', description: 'Gire o tronco de um lado para o outro de forma controlada.' },
      { id: 'c_qua_3', name: 'Alongamento de isquiotibiais', series: 2, reps: '30s', completed: false, intensity: 'Baixa', duration: '5 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1552196563-552592596137?w=600&auto=format&fit=crop&q=80', description: 'Tente alcançar os dedos dos pés mantendo as pernas esticadas.' },
      { id: 'c_qua_4', name: 'Abertura de quadril', series: 2, reps: '30s', completed: false, intensity: 'Baixa', duration: '5 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop&q=80', description: 'Posição de borboleta ou agachamento profundo para abrir os quadris.' }
    ],
  },
  {
    id: 'w_casa_quinta',
    name: 'Quinta-feira (Inferiores)',
    location: TrainingLocation.Casa,
    duration: 35,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'c_qui_1', name: 'Agachamento livre', series: 4, reps: '15-20', completed: false, intensity: 'Alta', duration: '10 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1567598508481-65985588ce2a?w=600&auto=format&fit=crop&q=80', description: 'Mantenha a postura ereta e o peso nos calcanhares.' },
      { id: 'c_qui_2', name: 'Afundo alternado', series: 3, reps: '12', completed: false, intensity: 'Alta', duration: '10 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80', description: 'Dê um passo à frente e flexione ambos os joelhos a 90 graus.' },
      { id: 'c_qui_3', name: 'Elevação pélvica', series: 3, reps: '15', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=600&auto=format&fit=crop&q=80', description: 'Deitado de barriga para cima, eleve o quadril contraindo os glúteos no topo.' },
      { id: 'c_qui_4', name: 'Elevação de panturrilha', series: 4, reps: '20', completed: false, intensity: 'Média', duration: '7 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80', description: 'Fique na ponta dos pés, contraindo as panturrilhas, e desça devagar.' }
    ],
  },
  {
    id: 'w_casa_sexta',
    name: 'Sexta-feira (Core)',
    location: TrainingLocation.Casa,
    duration: 30,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'c_sex_1', name: 'Prancha abdominal', series: 3, reps: '45-60s', completed: false, intensity: 'Alta', duration: '8 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=600&auto=format&fit=crop&q=80', description: 'Corpo reto, abdômen e glúteos contraídos. Respire.' },
      { id: 'c_sex_2', name: 'Abdominal infra', series: 3, reps: '15', completed: false, intensity: 'Alta', duration: '8 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop&q=80', description: 'Deitado, eleve as pernas esticadas até 90 graus e desça controladamente.' },
      { id: 'c_sex_3', name: 'Prancha lateral', series: 3, reps: '30s', completed: false, intensity: 'Média', duration: '8 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=80', description: 'Apoio em um antebraço. Mantenha o quadril alto.' },
      { id: 'c_sex_4', name: 'Abdominal remador', series: 3, reps: '15', completed: false, intensity: 'Alta', duration: '8 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&auto=format&fit=crop&q=80', description: 'Parta deitado totalmente esticado e abrace os joelhos no alto.' }
    ],
  },
  {
    id: 'w_casa_sabado',
    name: 'Sábado (HIIT)',
    location: TrainingLocation.Casa,
    duration: 25,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'c_sab_1', name: 'Burpees', series: 3, reps: '10', completed: false, intensity: 'Alta', duration: '6 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600&auto=format&fit=crop&q=80', description: 'Movimento explosivo. Flexão seguida de salto.' },
      { id: 'c_sab_2', name: 'Agachamento com salto', series: 3, reps: '15', completed: false, intensity: 'Alta', duration: '6 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1567598508481-65985588ce2a?w=600&auto=format&fit=crop&q=80', description: 'Agache e exploda em um salto. Amorteça a queda agachando novamente.' },
      { id: 'c_sab_3', name: 'Flexão com toque no ombro', series: 3, reps: '16', completed: false, intensity: 'Alta', duration: '6 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&auto=format&fit=crop&q=80', description: 'Na posição de prancha alta, toque o ombro oposto mantendo o quadril estável.' },
      { id: 'c_sab_4', name: 'Polichinelos', series: 3, reps: '1 min', completed: false, intensity: 'Média', duration: '6 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&auto=format&fit=crop&q=80', description: 'Exercício cardiovascular para manter a frequência cardíaca alta.' }
    ],
  },
  {
    id: 'w_casa_domingo',
    name: 'Domingo (Descanso)',
    location: TrainingLocation.Casa,
    duration: 0,
    completedPercentage: 0,
    isActive: false,
    exercises: [
      { id: 'c_dom_1', name: 'Descanso Total', series: 1, reps: '1', completed: false, intensity: 'Baixa', duration: '0 min', location: TrainingLocation.Casa, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=80', description: 'Dia reservado para descanso e recuperação muscular.' }
    ],
  },
];

export const defaultMeals: Meal[] = [
  {
    id: 'm1',
    name: 'Café da Manhã',
    calories: 450,
    macros: { protein: 25, carbs: 55, fat: 14, fiber: 6 },
    time: '08:00',
    image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=500&auto=format&fit=crop&q=80', // Smoothie bowl
    status: 'Completo',
  },
  {
    id: 'm2',
    name: 'Almoço',
    calories: 680,
    macros: { protein: 45, carbs: 65, fat: 22, fiber: 8 },
    time: '12:30',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&auto=format&fit=crop&q=80', // Salmon & asparagus
    status: 'Completo',
  },
  {
    id: 'm3',
    name: 'Jantar',
    calories: 430,
    macros: { protein: 35, carbs: 40, fat: 15, fiber: 7 },
    time: '19:30',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80', // Chicken salad
    status: 'Pendente',
  },
];

export const defaultPosts: Post[] = [
  {
    id: 'p1',
    authorName: 'Alex_Fit',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    timeAgo: 'Postado há 2 h',
    content: 'Crushed a personal best on deadlifts today! #gains #strength #powerlifting #focused',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
    likes: 245,
    commentsCount: 32,
    likedByUser: false,
    comments: [
      'Monstro demais!',
      'Qual a carga máxima?',
      'Inspiração total, mano.',
    ],
  },
  {
    id: 'p2',
    authorName: 'Sarah_Yoga',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    timeAgo: 'Postado há 5 min',
    content: 'Post-yoga fuel! 🌸 Love this recipe. #eatclean #yoga #healthy #wellness',
    image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=600&auto=format&fit=crop&q=80',
    likes: 180,
    commentsCount: 15,
    likedByUser: true,
    comments: [
      'Ficou lindo demais esse bowl!',
      'Passa a receita, pff',
    ],
  },
  {
    id: 'p3',
    authorName: 'Coach_Mike',
    authorAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    timeAgo: 'Postado há 5 h',
    content: 'Join the 30-day challenge starting next week! No excuses. Are you ready to level up your fitness journey? 💪 #fitnesschallenge #discipline',
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&auto=format&fit=crop&q=80',
    likes: 389,
    commentsCount: 54,
    likedByUser: false,
    comments: [
      'Estou dentro, coach!',
      'Dessa vez eu vou com tudo!',
      'Contando os dias!',
    ],
  },
];
