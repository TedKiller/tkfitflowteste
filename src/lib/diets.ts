import { WeeklyMenu, DayMenu, DailyMeal, DietIngredient, Goal } from '../types';

// Helper to create a standard meal structure
const createMeal = (
  id: string,
  name: string,
  time: string,
  items: DietIngredient[],
  baseMacros: { kcal: number; protein: number; carbs: number; fat: number }
): DailyMeal => ({
  id,
  name,
  time,
  consumed: false,
  items,
  macros: baseMacros,
});

const defaultMacros = { kcal: 350, protein: 25, carbs: 30, fat: 10 };

// Base templates (these assume a baseline of ~2000kcal). 
// The scaling algorithm will adjust the 'scalable: true' items.

export const dietaEmagrecimento: WeeklyMenu = {
  id: 'diet_emagrecimento_base',
  dietType: Goal.PerderPeso,
  days: {
    segunda: {
      meals: [
        createMeal('seg_m1', 'Café da Manhã', '08:00', [
          { name: 'Ovos mexidos', amount: 2, unit: 'unid', scalable: false },
          { name: 'Fatia de mamão', amount: 1, unit: 'fatia', scalable: false }
        ], { kcal: 220, protein: 14, carbs: 15, fat: 12 }),
        createMeal('seg_m2', 'Lanche da Manhã', '10:30', [
          { name: 'Maçã verde', amount: 1, unit: 'unid', scalable: false }
        ], { kcal: 80, protein: 0, carbs: 20, fat: 0 }),
        createMeal('seg_m3', 'Almoço', '13:00', [
          { name: 'Patinho moído', amount: 120, unit: 'g', scalable: true },
          { name: 'Abobrinha em cubos', amount: 100, unit: 'g', scalable: true },
          { name: 'Salada de folhas', amount: 1, unit: 'porção', scalable: false }
        ], { kcal: 350, protein: 35, carbs: 10, fat: 12 }),
        createMeal('seg_m4', 'Lanche da Tarde', '16:00', [
          { name: 'Iogurte grego desnatado', amount: 1, unit: 'pote', scalable: false }
        ], { kcal: 90, protein: 15, carbs: 7, fat: 0 }),
        createMeal('seg_m5', 'Jantar', '19:30', [
          { name: 'Claras de ovo', amount: 3, unit: 'unid', scalable: false },
          { name: 'Gema', amount: 1, unit: 'unid', scalable: false },
          { name: 'Espinafre', amount: 1, unit: 'porção', scalable: false }
        ], { kcal: 180, protein: 20, carbs: 5, fat: 8 })
      ]
    },
    terca: {
      meals: [
        createMeal('ter_m1', 'Café da Manhã', '08:00', [
          { name: 'Ovo', amount: 1, unit: 'unid', scalable: false },
          { name: 'Tapioca', amount: 1, unit: 'colher', scalable: false }
        ], { kcal: 180, protein: 8, carbs: 20, fat: 6 }),
        createMeal('ter_m2', 'Lanche da Manhã', '10:30', [
          { name: 'Pera', amount: 1, unit: 'unid', scalable: false }
        ], { kcal: 60, protein: 0, carbs: 15, fat: 0 }),
        createMeal('ter_m3', 'Almoço', '13:00', [
          { name: 'Peito de frango grelhado', amount: 120, unit: 'g', scalable: true },
          { name: 'Brócolis cozido', amount: 100, unit: 'g', scalable: true }
        ], { kcal: 300, protein: 38, carbs: 10, fat: 5 }),
        createMeal('ter_m4', 'Lanche da Tarde', '16:00', [
          { name: 'Queijo cottage', amount: 2, unit: 'colheres', scalable: false },
          { name: 'Morangos picados', amount: 1, unit: 'xícara', scalable: false }
        ], { kcal: 120, protein: 14, carbs: 10, fat: 2 }),
        createMeal('ter_m5', 'Jantar', '19:30', [
          { name: 'Sopa leve de legumes', amount: 1, unit: 'prato', scalable: true },
          { name: 'Frango desfiado', amount: 80, unit: 'g', scalable: true }
        ], { kcal: 220, protein: 25, carbs: 20, fat: 4 })
      ]
    },
    quarta: {
      meals: [
        createMeal('qua_m1', 'Café da Manhã', '08:00', [
          { name: 'Iogurte natural', amount: 1, unit: 'pote', scalable: false },
          { name: 'Sementes de chia', amount: 1, unit: 'colher', scalable: false }
        ], { kcal: 150, protein: 8, carbs: 12, fat: 6 }),
        createMeal('qua_m2', 'Lanche da Manhã', '10:30', [
          { name: 'Fatia de melão', amount: 1, unit: 'fatia', scalable: false }
        ], { kcal: 40, protein: 0, carbs: 10, fat: 0 }),
        createMeal('qua_m3', 'Almoço', '13:00', [
          { name: 'Omelete completo (ovos)', amount: 2, unit: 'unid', scalable: false },
          { name: 'Salada de folhas', amount: 1, unit: 'porção', scalable: false }
        ], { kcal: 200, protein: 14, carbs: 5, fat: 12 }),
        createMeal('qua_m4', 'Lanche da Tarde', '16:00', [
          { name: 'Biscoitos de arroz', amount: 2, unit: 'unid', scalable: false },
          { name: 'Requeijão light', amount: 1, unit: 'colher', scalable: false }
        ], { kcal: 110, protein: 4, carbs: 15, fat: 4 }),
        createMeal('qua_m5', 'Jantar', '19:30', [
          { name: 'Tilápia assada no forno', amount: 150, unit: 'g', scalable: true },
          { name: 'Couve-flor', amount: 100, unit: 'g', scalable: true }
        ], { kcal: 250, protein: 35, carbs: 8, fat: 5 })
      ]
    },
    quinta: {
      meals: [
        createMeal('qui_m1', 'Café da Manhã', '08:00', [
          { name: 'Vitamina de morango com leite desnatado', amount: 1, unit: 'copo', scalable: true }
        ], { kcal: 150, protein: 8, carbs: 20, fat: 2 }),
        createMeal('qui_m2', 'Lanche da Manhã', '10:30', [
          { name: 'Kiwi', amount: 1, unit: 'unid', scalable: false }
        ], { kcal: 50, protein: 0, carbs: 12, fat: 0 }),
        createMeal('qui_m3', 'Almoço', '13:00', [
          { name: 'Iscas de lagarto acebolado', amount: 120, unit: 'g', scalable: true },
          { name: 'Pimentão', amount: 50, unit: 'g', scalable: false }
        ], { kcal: 320, protein: 32, carbs: 8, fat: 14 }),
        createMeal('qui_m4', 'Lanche da Tarde', '16:00', [
          { name: 'Mix de castanhas', amount: 30, unit: 'g', scalable: false }
        ], { kcal: 180, protein: 5, carbs: 6, fat: 16 }),
        createMeal('qui_m5', 'Jantar', '19:30', [
          { name: 'Salada completa', amount: 1, unit: 'porção', scalable: false },
          { name: 'Atum conservado em água', amount: 1, unit: 'lata', scalable: true }
        ], { kcal: 200, protein: 25, carbs: 10, fat: 4 })
      ]
    },
    sexta: {
      meals: [
        createMeal('sex_m1', 'Café da Manhã', '08:00', [
          { name: 'Ovos cozidos', amount: 2, unit: 'unid', scalable: false },
          { name: 'Café puro', amount: 1, unit: 'xícara', scalable: false }
        ], { kcal: 140, protein: 12, carbs: 2, fat: 10 }),
        createMeal('sex_m2', 'Lanche da Manhã', '10:30', [
          { name: 'Goiaba', amount: 1, unit: 'unid', scalable: false }
        ], { kcal: 60, protein: 1, carbs: 14, fat: 0 }),
        createMeal('sex_m3', 'Almoço', '13:00', [
          { name: 'Filé de peixe branco', amount: 150, unit: 'g', scalable: true },
          { name: 'Salada de repolho', amount: 100, unit: 'g', scalable: false }
        ], { kcal: 220, protein: 30, carbs: 8, fat: 4 }),
        createMeal('sex_m4', 'Lanche da Tarde', '16:00', [
          { name: 'Gelatina zero', amount: 1, unit: 'taça', scalable: false },
          { name: 'Cubos de maçã', amount: 50, unit: 'g', scalable: false }
        ], { kcal: 30, protein: 2, carbs: 7, fat: 0 }),
        createMeal('sex_m5', 'Jantar', '19:30', [
          { name: 'Espaguete de abobrinha', amount: 150, unit: 'g', scalable: true },
          { name: 'Carne moída (patinho)', amount: 100, unit: 'g', scalable: true }
        ], { kcal: 300, protein: 28, carbs: 10, fat: 12 })
      ]
    },
    sabado: {
      meals: [
        createMeal('sab_m1', 'Café da Manhã', '08:00', [
          { name: 'Panqueca de aveia (massa fina)', amount: 1, unit: 'unid', scalable: true }
        ], { kcal: 180, protein: 6, carbs: 30, fat: 4 }),
        createMeal('sab_m2', 'Lanche da Manhã', '10:30', [
          { name: 'Laranja-lima', amount: 1, unit: 'unid', scalable: false }
        ], { kcal: 50, protein: 1, carbs: 12, fat: 0 }),
        createMeal('sab_m3', 'Almoço', '13:00', [
          { name: 'Frango desfiado', amount: 120, unit: 'g', scalable: true },
          { name: 'Purê de abóbora', amount: 100, unit: 'g', scalable: true }
        ], { kcal: 280, protein: 30, carbs: 20, fat: 6 }),
        createMeal('sab_m4', 'Lanche da Tarde', '16:00', [
          { name: 'Abacate', amount: 50, unit: 'g', scalable: false },
          { name: 'Gotas de limão', amount: 1, unit: 'fio', scalable: false }
        ], { kcal: 80, protein: 1, carbs: 4, fat: 7 }),
        createMeal('sab_m5', 'Jantar', '19:30', [
          { name: 'Wrap de folha de alface', amount: 2, unit: 'unid', scalable: false },
          { name: 'Frango e cenoura', amount: 100, unit: 'g', scalable: true }
        ], { kcal: 200, protein: 25, carbs: 8, fat: 6 })
      ]
    },
    domingo: {
      meals: [
        createMeal('dom_m1', 'Café da Manhã', '08:00', [
          { name: 'Ovos mexidos', amount: 2, unit: 'unid', scalable: false },
          { name: 'Queijo minas frescal', amount: 1, unit: 'fatia', scalable: false }
        ], { kcal: 200, protein: 18, carbs: 2, fat: 14 }),
        createMeal('dom_m2', 'Lanche da Manhã', '10:30', [
          { name: 'Taça de morangos', amount: 1, unit: 'taça', scalable: false }
        ], { kcal: 50, protein: 1, carbs: 12, fat: 0 }),
        createMeal('dom_m3', 'Almoço', '13:00', [
          { name: 'Peixe no papelote', amount: 150, unit: 'g', scalable: true },
          { name: 'Tomates e cebola roxa', amount: 1, unit: 'porção', scalable: false }
        ], { kcal: 250, protein: 32, carbs: 10, fat: 6 }),
        createMeal('dom_m4', 'Lanche da Tarde', '16:00', [
          { name: 'Iogurte natural', amount: 1, unit: 'pote', scalable: false },
          { name: 'Aveia', amount: 1, unit: 'colher', scalable: false }
        ], { kcal: 130, protein: 8, carbs: 16, fat: 4 }),
        createMeal('dom_m5', 'Jantar', '19:30', [
          { name: 'Caldo verde fit (couve-flor)', amount: 1, unit: 'prato', scalable: true }
        ], { kcal: 150, protein: 10, carbs: 15, fat: 5 })
      ]
    }
  }
};

// We create abbreviated placeholders for the other diets for brevity, 
// normally we would map all 7 days for each just like above.
export const dietaHipertrofia: WeeklyMenu = {
  id: 'diet_hipertrofia_base',
  dietType: Goal.GanharMassa,
  days: {
    segunda: {
      meals: [
        createMeal('seg_m1', 'Café da Manhã', '08:00', [
          { name: 'Vitamina (leite, 2 bananas, aveia, whey)', amount: 1, unit: 'copo grande', scalable: true }
        ], { kcal: 450, protein: 35, carbs: 60, fat: 8 }),
        createMeal('seg_m2', 'Lanche da Manhã', '10:30', [
          { name: 'Pão integral', amount: 2, unit: 'fatias', scalable: true },
          { name: 'Pasta de amendoim', amount: 1, unit: 'colher', scalable: true }
        ], { kcal: 280, protein: 10, carbs: 30, fat: 12 }),
        createMeal('seg_m3', 'Almoço', '13:00', [
          { name: 'Macarrão integral', amount: 200, unit: 'g', scalable: true },
          { name: 'Carne moída', amount: 150, unit: 'g', scalable: true },
          { name: 'Molho tomate', amount: 2, unit: 'colheres', scalable: false }
        ], { kcal: 650, protein: 45, carbs: 70, fat: 18 }),
        createMeal('seg_m4', 'Lanche da Tarde', '16:00', [
          { name: 'Panqueca doce (ovos, banana, cacau)', amount: 1, unit: 'porção', scalable: true }
        ], { kcal: 320, protein: 15, carbs: 45, fat: 8 }),
        createMeal('seg_m5', 'Jantar', '19:30', [
          { name: 'Frango grelhado', amount: 150, unit: 'g', scalable: true },
          { name: 'Arroz', amount: 150, unit: 'g', scalable: true },
          { name: 'Feijão', amount: 1, unit: 'concha', scalable: true }
        ], { kcal: 500, protein: 45, carbs: 60, fat: 8 })
      ]
    },
    // We duplicate monday to other days for this prototype so it is fully populated
    terca: { meals: [] },
    quarta: { meals: [] },
    quinta: { meals: [] },
    sexta: { meals: [] },
    sabado: { meals: [] },
    domingo: { meals: [] }
  }
};

// Copy monday to all days for Hipertrofia for the prototype
const daysH = ['terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'];
daysH.forEach(d => {
  dietaHipertrofia.days[d] = JSON.parse(JSON.stringify(dietaHipertrofia.days.segunda));
});

export const dietaManutencao: WeeklyMenu = {
  id: 'diet_manutencao_base',
  dietType: Goal.FicarEmForma,
  days: {
    segunda: {
      meals: [
        createMeal('seg_m1', 'Café da Manhã', '08:00', [
          { name: 'Pão de fermentação natural', amount: 2, unit: 'fatias', scalable: true },
          { name: 'Cream cheese', amount: 1, unit: 'colher', scalable: false }
        ], { kcal: 250, protein: 8, carbs: 35, fat: 8 }),
        createMeal('seg_m2', 'Lanche da Manhã', '10:30', [
          { name: 'Mix de castanhas', amount: 30, unit: 'g', scalable: false }
        ], { kcal: 180, protein: 5, carbs: 6, fat: 16 }),
        createMeal('seg_m3', 'Almoço', '13:00', [
          { name: 'Sobrecoxa assada', amount: 120, unit: 'g', scalable: true },
          { name: 'Mix de legumes na manteiga', amount: 100, unit: 'g', scalable: true }
        ], { kcal: 450, protein: 28, carbs: 15, fat: 28 }),
        createMeal('seg_m4', 'Lanche da Tarde', '16:00', [
          { name: 'Bolo simples caseiro', amount: 1, unit: 'fatia', scalable: false },
          { name: 'Café', amount: 1, unit: 'xícara', scalable: false }
        ], { kcal: 200, protein: 4, carbs: 30, fat: 8 }),
        createMeal('seg_m5', 'Jantar', '19:30', [
          { name: 'Wrap de pão sírio', amount: 1, unit: 'unid', scalable: true },
          { name: 'Patê de atum e alface', amount: 2, unit: 'colheres', scalable: true }
        ], { kcal: 350, protein: 25, carbs: 35, fat: 12 })
      ]
    },
    terca: { meals: [] },
    quarta: { meals: [] },
    quinta: { meals: [] },
    sexta: { meals: [] },
    sabado: { meals: [] },
    domingo: { meals: [] }
  }
};

const daysM = ['terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'];
daysM.forEach(d => {
  dietaManutencao.days[d] = JSON.parse(JSON.stringify(dietaManutencao.days.segunda));
});

export const baseDiets = [dietaEmagrecimento, dietaHipertrofia, dietaManutencao];
