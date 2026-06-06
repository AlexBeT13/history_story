export const stories = [
  {
    id: "forest",
    title: "Темный лес",
    description: "Выбраться из загадочного леса",
    startScene: "start",

    scenes: {
      start: {
        text: "Ты стоишь у входа в темный лес. Что будешь делать?",
        choices: [
          { text: "Пойти прямо", next: "wolf" },
          { text: "Повернуть налево", next: "river" }
        ]
      },

      wolf: {
        text: "Перед тобой появился волк.",
        choices: [
          { text: "Убежать", next: "badEnd" },
          { text: "Залезть на дерево", next: "goodEnd" }
        ]
      },

      river: {
        text: "Ты вышел к реке.",
        choices: [
          { text: "Переплыть", next: "badEnd" },
          { text: "Найти мост", next: "neutralEnd" }
        ]
      },

      goodEnd: {
        text: "Ты выбрался из леса. Хорошая концовка.",
        ending: true
      },

      neutralEnd: {
        text: "Ты нашел деревню. Нейтральная концовка.",
        ending: true
      },

      badEnd: {
        text: "Ты заблудился в лесу. Плохая концовка.",
        ending: true
      }
    }
  },

  {
    id: "space",
    title: "Космическая миссия",
    description: "Спаси экипаж корабля",
    startScene: "start",

    scenes: {
      start: {
        text: "Получен сигнал бедствия.",
        choices: [
          { text: "Лететь на помощь", next: "help" },
          { text: "Игнорировать сигнал", next: "badEnd" }
        ]
      },

      help: {
        text: "Ты нашел поврежденный корабль.",
        choices: [
          { text: "Спасти экипаж", next: "goodEnd" },
          { text: "Забрать ресурсы", next: "neutralEnd" }
        ]
      },

      goodEnd: {
        text: "Экипаж спасен.",
        ending: true
      },

      neutralEnd: {
        text: "Ты выжил, но потерял уважение команды.",
        ending: true
      },

      badEnd: {
        text: "Сектор уничтожен. Плохая концовка.",
        ending: true
      }
    }
  },

  {
    id: "castle",
    title: "Заброшенный замок",
    description: "Исследуй древний замок",
    startScene: "start",

    scenes: {
      start: {
        text: "Ты вошел в старый замок.",
        choices: [
          { text: "Подняться на башню", next: "goodEnd" },
          { text: "Спуститься в подвал", next: "badEnd" }
        ]
      },

      goodEnd: {
        text: "Ты нашел сокровища.",
        ending: true
      },

      badEnd: {
        text: "Ты попал в ловушку.",
        ending: true
      }
    }
  },

  {
    id: "island",
    title: "Необитаемый остров",
    description: "Попробуй выжить",
    startScene: "start",

    scenes: {
      start: {
        text: "Ты оказался на острове.",
        choices: [
          { text: "Искать еду", next: "goodEnd" },
          { text: "Плыть в океан", next: "badEnd" }
        ]
      },

      goodEnd: {
        text: "Ты дождался спасателей.",
        ending: true
      },

      badEnd: {
        text: "Океан оказался слишком опасным.",
        ending: true
      }
    }
  }
];