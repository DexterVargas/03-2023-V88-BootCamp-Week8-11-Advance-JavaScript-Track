function $query(HTMLtag) {
    const selector = document.querySelectorAll(HTMLtag);
    selector.click = function (callback) {
        for (let i = 0; i < selector.length; i++) {
            selector[i].addEventListener('click',callback);
        }
    }
    selector.hide = function () {
        for (let i = 0; i < selector.length; i++) {
                selector[i].style.display ='none';
        }
    }
    selector.show =function () {
        for (let i = 0; i < selector.length; i++) {
            selector[i].style.display ='block';
        }
    } 
    return selector;
}

/**
 * Will not work when the script tag on index is not here.
 */

// const $query = function(HTMLtag) {
//     const object = {
//         selector: document.querySelectorAll(HTMLtag),
//         click: function (callback) {
//             for (let i = 0; i < this.selector.length; i++) {
//                 this.selector[i].addEventListener('click',callback);
//             }
//         },
//         hide: function () {
//             for (let i = 0; i < this.selector.length; i++) {
//                 this.selector[i].style.display ='none';
//             }
//         },
//         show: function () {
//             for (let i = 0; i < this.selector.length; i++) {
//                 this.selector[i].style.display ='block';
//             }
//         } 
//     }
//     return object;
// }

/**
 * Will not work when the script tag on index is not here.
 */
// function $query(HTMLtag) {
//     const selector = document.querySelectorAll(HTMLtag);
//     function click (callback) {
//         for (let i = 0; i < selector.length; i++) {
//             selector[i].addEventListener('click',callback);
//         }
//     }
//     function hide () {
//         for (let i = 0; i < selector.length; i++) {
//                 selector[i].style.display ='none';
//         }
//     }
//     function show () {
//         for (let i = 0; i < selector.length; i++) {
//             selector[i].style.display ='block';
//         }
//     } 
//     return {
//         hide, show, click
//     };
// }