const arrObj = [
    {
        title: 'Which language runs in a web browser?',
        label1: 'Java',
        label2: 'C',
        label3: 'Python',
        label4: 'JavaScript',
    },
    {
        title: 'What dose CSS stand for?',
        label1: 'Central Style Sheets',
        label2: 'Cascading Style Sheets',
        label3: 'Cascading Simple Sheets',
        label4: 'Cars SUVs Sailboats',
    },
    {
        title: 'What dose HTML stand for?',
        label1: 'Hypertext Markup Language',
        label2: 'Hypertext Markdown Language',
        label3: 'Hyperloop Machine Language',
        label4: 'Hellcopters Terminals Motorboats Lamborginis',
    },
    {
        title: 'What year was JavaScript launched?',
        label1: '1996',
        label2: '1995',
        label3: '1994',
        label4: 'none of the above',
    },
];
const submit = document.querySelector(`.submit`);
const chenageDiv = document.querySelector('.chenage');
let allAns = [];
let qurstion = 0;
let curAns = 0;
// update qurstion
const updateQurstion = () => {
    chenageDiv.innerHTML = ` <h2>${arrObj[qurstion]?.title}</h2>
        <div class="form">
          <div class="checkDiv">
            <input type="radio" name="radio">
            <label for="radio">${arrObj[qurstion]?.label1}</label>
          </div>
          <div class="checkDiv">
            <input type="radio" name="radio">
            <label for="radio">${arrObj[qurstion]?.label2}</label>
          </div>
          <div class="checkDiv">
            <input type="radio" name="radio">
            <label for="radio">${arrObj[qurstion]?.label3}</label>
          </div>
          <div class="checkDiv">
            <input type="radio" name="radio">
            <label for="radio">${arrObj[qurstion]?.label4}</label>
          </div>
        </div>`;
};
// updateResult
const updateResult = () => {
    allAns.forEach(vlu => {
        if (vlu == arrObj[0]?.label4 ||
            vlu == arrObj[1]?.label2 ||
            vlu == arrObj[2]?.label1 ||
            vlu == arrObj[3]?.label2) {
            curAns++;
        }
    });
    chenageDiv.innerHTML = `<h2>You answered ${curAns}/${arrObj.length} questions correctly</h2> <button class="reload"> Reload </button>`;
    const reload = document.querySelector('.reload');
    submit.style.display = 'none';
    reload.addEventListener('click', () => {
        qurstion = 0;
        allAns = [];
        curAns = 0;
        reload.style.display = 'none';
        submit.style.display = 'block';
        updateQurstion();
    });
};
// submit btn add to Listener
submit.addEventListener('click', e => {
    e.preventDefault();
    const input = document.querySelectorAll('input');
    input.forEach((check) => {
        if (check.checked) {
            if (qurstion >= 3) {
                allAns.push(check.nextElementSibling?.textContent || '');
                updateResult();
            }
            else {
                qurstion++;
                allAns.push(check.nextElementSibling?.textContent || '');
                updateQurstion();
            }
        }
    });
});
export {};
//# sourceMappingURL=script.js.map