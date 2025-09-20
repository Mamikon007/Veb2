// вешаем на окно прослушку загрузки DOM-дерева
// по окнчании загрузки, будет запущена функция
/**
 * ОСНОВНОЙ JAVASCRIPT ФАЙЛ ДЛЯ МОБИЛЬНОГО МЕНЮ
 * 
 * Этот файл отвечает за:
 * 1. Определение мобильных устройств
 * 2. Показ/скрытие гамбургер-меню
 * 3. Анимацию гамбургер-кнопки
 * 4. Управление мобильным меню
 * 5. Адаптивность при изменении размера окна
 */

// Запуск кода после полной загрузки страницы
window.onload = () => {
    // ПОЛУЧЕНИЕ DOM ЭЛЕМЕНТОВ
    // Ищем элементы DOM-дерева для последующих манипуляций
    const burgerNode = document.querySelector(".header__burger_menu");     // Кнопка гамбургер-меню (3 полоски)
    const mobileMenuNode = document.querySelector(".mobile_menu");         // Контейнер мобильного меню
    const bodyNode = document.querySelector("body");                       // Тело страницы для управления скроллом
  
    /**
     * ФУНКЦИЯ ОПРЕДЕЛЕНИЯ МОБИЛЬНОГО УСТРОЙСТВА
     * 
     * Проверяет User Agent браузера на наличие мобильных устройств
     * Возвращает true если устройство мобильное, false если десктоп
     * 
     * Используется для:
     * - Показа гамбургер-меню на мобильных устройствах
     * - Скрытия десктопного меню на мобильных
     */
    window.isMobileBrowser = () => {
      let check = false;
      (function (a) {
        // Регулярные выражения для определения мобильных устройств
        if (
          /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(
            a
          ) ||
          /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(
            a.substr(0, 4)
          )
        )
          check = true;
      })(navigator.userAgent || navigator.vendor || window.opera);
      return check;
    };
  
    // Вывод в консоль для отладки
    console.log(isMobileBrowser());
  
    /**
     * ФУНКЦИИ УПРАВЛЕНИЯ СКРОЛЛОМ СТРАНИЦЫ
     * 
     * noOverflow() - блокирует скролл страницы (добавляет класс "oh")
     * overflow() - разблокирует скролл страницы (убирает класс "oh")
     * 
     * В текущей реализации не используются, так как мобильное меню накладывается поверх контента
     */
    const noOverflow = () => bodyNode.classList.add("oh");
    const overflow = () => bodyNode.classList.remove("oh");
  
    /**
     * ФУНКЦИИ УПРАВЛЕНИЯ МОБИЛЬНЫМ МЕНЮ
     * 
     * showMenu() - показывает мобильное меню (добавляет класс "show")
     * hideMenu() - скрывает мобильное меню (убирает класс "show")
     */
    const showMenu = () => {
      if (mobileMenuNode) {
        mobileMenuNode.classList.add("show");
        console.log("Menu shown");
      }
    };
    
    const hideMenu = () => {
      if (mobileMenuNode) {
        mobileMenuNode.classList.remove("show");
        console.log("Menu hidden");
      }
    };

    /**
     * ФУНКЦИИ УПРАВЛЕНИЯ ГАМБУРГЕР-КНОПКОЙ
     * 
     * hideBurger() - скрывает гамбургер-кнопку (добавляет класс "hidden")
     * showBurger() - показывает гамбургер-кнопку (убирает класс "hidden" и "active")
     */
    const hideBurger = () => {
      if (burgerNode) burgerNode.classList.add("hidden");
      hideMenu();
    };
    
    const showBurger = () => {
      if (burgerNode) {
        burgerNode.classList.remove("hidden");
        burgerNode.classList.remove("active");
      }
      hideMenu();
    };
  
    /**
     * ФУНКЦИЯ ОБНОВЛЕНИЯ СОСТОЯНИЯ ГАМБУРГЕР-МЕНЮ
     * 
     * Определяет, нужно ли показывать гамбургер-меню в зависимости от:
     * - Ширины окна браузера (<= 1024px)
     * - Типа устройства (мобильное/десктоп)
     * 
     * Вызывается при:
     * - Загрузке страницы
     * - Изменении размера окна (resize)
     */
    const updateBurgerState = () => {
      const width = window.innerWidth;
      console.log("width: ", width);

      // Если экран мобильный (ширина <= 1024px или мобильное устройство)
      if (width <= 1024 || isMobileBrowser()) {
        showBurger(); // Показываем гамбургер-кнопку
        // На мобильных устройствах меню должно быть скрыто по умолчанию
        if (mobileMenuNode) {
          mobileMenuNode.classList.remove("show");
          console.log("Menu initialized as hidden");
        }
        // Убираем активное состояние гамбургера
        if (burgerNode) {
          burgerNode.classList.remove("active");
        }
      } else {
        // Если экран десктопный
        hideBurger(); // Скрываем гамбургер-кнопку
      }
    };
  
    // Инициализация состояния при загрузке страницы
    updateBurgerState();
  
    // ОБРАБОТЧИК ИЗМЕНЕНИЯ РАЗМЕРА ОКНА
    // Автоматически переключает между мобильным и десктопным режимом
    window.addEventListener("resize", updateBurgerState);
  
    /**
     * ОБРАБОТЧИК КЛИКА ПО ГАМБУРГЕР-КНОПКЕ
     * 
     * Переключает состояние мобильного меню:
     * - Если меню закрыто - открывает его
     * - Если меню открыто - закрывает его
     * 
     * Также управляет анимацией гамбургер-кнопки (класс "active")
     */
    const handleBurgerClick = () => {
      console.log("Burger clicked");
      if (mobileMenuNode.classList.contains("show")) {
        // Меню открыто - закрываем его
        console.log("Closing menu");
        burgerNode.classList.remove("active");
        hideMenu();
      } else {
        // Меню закрыто - открываем его
        console.log("Opening menu");
        burgerNode.classList.add("active");
        showMenu();
      }
    };
  
    // ПОДКЛЮЧЕНИЕ ОБРАБОТЧИКА КЛИКА К ГАМБУРГЕР-КНОПКЕ
    if (burgerNode) burgerNode.addEventListener("click", handleBurgerClick);
  
    /**
     * ОБРАБОТЧИК КЛИКА ПО ОВЕРЛЕЮ (ЗАТЕМНЕННОМУ ФОНУ)
     * 
     * Закрывает мобильное меню при клике на затемненную область
     * Проверяет, что клик был именно по самому контейнеру меню, а не по его содержимому
     */
    if (mobileMenuNode) {
      mobileMenuNode.addEventListener("click", (e) => {
        if (e.target === mobileMenuNode) {
          burgerNode.classList.remove("active");
          hideMenu();
        }
      });
    }
  };