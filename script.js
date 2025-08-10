let x = 0;
let object = {};
object.arrTask = [];
object.arrId = [];
object.arrStatus = [];

document.getElementById('quoteInput').addEventListener('click', function () {
    document.getElementById('quote').innerHTML = "";
});

function addQuote() {
    let quote = document.getElementById('quoteInput').value.trim();
    if (quote === "" || quote === null) {
        alert("Please enter a quote!");
        return;
    }
    document.getElementById('qAdd').style.display = "none";
    document.getElementById('quote').style.display = "flex";
    document.getElementById('quote').innerHTML = '"' + quote + '"';
    document.getElementById('quoteInput').style.display = "none";
    document.getElementById('change').style.display = "block";
    localStorage.setItem('quote', JSON.stringify(quote));
    document.getElementById('quoteInput').value = "";
}

function changeQuote() {
    document.getElementById('qAdd').style.display = "inline";
    document.getElementById('change').style.display = "none";
    document.getElementById('quote').style.display = "none";
    document.getElementById('quoteInput').style.display = "block";
    localStorage.removeItem('quote');
}

function addTask() {
    let task = document.getElementById('taskInput').value.trim();
    if (task === "" || task === null) {
        alert("Please enter a task!");
        return;
    }
    x++;
    let taskNumber = "task" + x;
    let taskItem = document.createElement('li');
    let liId = "task" + x + "li";
    console.log(liId);
    taskItem.setAttribute('id', liId);
    document.getElementById('todoList').appendChild(taskItem).innerHTML = `<div class="container">
                    <input type="checkbox" id="${taskNumber}">
                    <label for="${taskNumber}" class="custom-cbox">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" enable-background="new 0 0 64 64">
                            <path d="M32,2C15.431,2,2,15.432,2,32c0,16.568,13.432,30,30,30c16.568,0,30-13.432,30-30C62,15.432,48.568,2,32,2z M25.025,50
                l-0.02-0.02L24.988,50L11,35.6l7.029-7.164l6.977,7.184l21-21.619L53,21.199L25.025,50z"
                                fill="currentcolor" />
                        </svg>
                    </label>
                    <label class="todo-text" for="${taskNumber}">${task}</label>
                    <button onclick="deleteTodo('${taskNumber}')" class="delete-todo">
                        <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100"
                            viewBox="0,0,256,256">
                            <g fill-opacity="0" fill="currentcolor" fill-rule="nonzero" stroke="none" stroke-width="1"
                                stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="10" stroke-dasharray=""
                                stroke-dashoffset="0" font-family="none" font-weight="none" font-size="none"
                                text-anchor="none" style="mix-blend-mode: normal">
                                <path d="M0,256v-256h256v256z" id="bgRectangle"></path>
                            </g>
                            <g fill="currentcolor" fill-rule="nonzero" stroke="none" stroke-width="1"
                                stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="10" stroke-dasharray=""
                                stroke-dashoffset="0" font-family="none" font-weight="none" font-size="none"
                                text-anchor="none" style="mix-blend-mode: normal">
                                <g transform="scale(10.66667,10.66667)">
                                    <path
                                        d="M10,2l-1,1h-6v2h18v-2h-6l-1,-1zM4.36523,7l1.70313,15h11.86328l1.70313,-15z">
                                    </path>
                                </g>
                            </g>
                        </svg>
                    </button>
                </div>`;
    document.getElementById('taskInput').value = "";
    object = JSON.parse(localStorage.getItem('object'));
    object.arrTask.push(task);
    object.arrId.push(taskNumber);
    object.arrStatus.push(false);
    console.log(JSON.stringify(object));
    localStorage.setItem('object', JSON.stringify(object));


}

function deleteTodo(taskNumber) {
    console.log('item delete activated')
    console.log(taskNumber + "li");
    let object = JSON.parse(localStorage.getItem('object'));
    let task = document.getElementById(taskNumber + "li");
    for (let i = 0; i < object.arrId.length; i++) {
        if (object.arrId[i] === taskNumber) {
            object.arrId.splice(i, 1);
            object.arrTask.splice(i, 1);
            object.arrStatus.splice(i, 1);
            break;
        }
    }
    console.log(JSON.stringify(object));
    localStorage.setItem('object', JSON.stringify(object));
    task.remove();

}

window.onload = updateQuote();

function updateQuote() {
    console.log('updateQuote activated');
    let quote = JSON.parse(localStorage.getItem('quote'));
    if (quote === "" || quote === null) {
        console.log('no previous quote found !');
        updateTodos();
        return 0;
    }
    document.getElementById('qAdd').style.display = "none";
    document.getElementById('quote').style.display = "flex";
    document.getElementById('quote').innerHTML = '"' + quote + '"';
    document.getElementById('quoteInput').style.display = "none";
    document.getElementById('change').style.display = "block";
    console.log('quote updated');
    updateTodos();
}

function updateTodos() {
    console.log('updateTodos activated');
    let object = JSON.parse(localStorage.getItem('object'));
    if (object === null || object === "") {
        object = {};
        object.arrId = [];
        object.arrTask = [];
        object.arrStatus = [];
        localStorage.setItem('object', JSON.stringify(object));
        console.log('no previous tasks found !');
        return 0;
    }
    else {
        for (let i = 0; i < object.arrTask.length; i++) {
            x++;
            let taskItem = document.createElement('li');
            let taskNumber = object.arrId[i];
            let liId = taskNumber + "li";
            taskItem.setAttribute('id', liId);
            let task = object.arrTask[i];
            document.getElementById('todoList').appendChild(taskItem).innerHTML = `<div class="container">
                    <input type="checkbox" id="${taskNumber}">
                    <label for="${taskNumber}" class="custom-cbox">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" enable-background="new 0 0 64 64">
                            <path d="M32,2C15.431,2,2,15.432,2,32c0,16.568,13.432,30,30,30c16.568,0,30-13.432,30-30C62,15.432,48.568,2,32,2z M25.025,50
                l-0.02-0.02L24.988,50L11,35.6l7.029-7.164l6.977,7.184l21-21.619L53,21.199L25.025,50z"
                                fill="currentcolor" />
                        </svg>
                    </label>
                    <label class="todo-text" for="${taskNumber}">${task}</label>
                    <button onclick="deleteTodo('${taskNumber}')" class="delete-todo">
                        <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100"
                            viewBox="0,0,256,256">
                            <g fill-opacity="0" fill="currentcolor" fill-rule="nonzero" stroke="none" stroke-width="1"
                                stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="10" stroke-dasharray=""
                                stroke-dashoffset="0" font-family="none" font-weight="none" font-size="none"
                                text-anchor="none" style="mix-blend-mode: normal">
                                <path d="M0,256v-256h256v256z" id="bgRectangle"></path>
                            </g>
                            <g fill="currentcolor" fill-rule="nonzero" stroke="none" stroke-width="1"
                                stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="10" stroke-dasharray=""
                                stroke-dashoffset="0" font-family="none" font-weight="none" font-size="none"
                                text-anchor="none" style="mix-blend-mode: normal">
                                <g transform="scale(10.66667,10.66667)">
                                    <path
                                        d="M10,2l-1,1h-6v2h18v-2h-6l-1,-1zM4.36523,7l1.70313,15h11.86328l1.70313,-15z">
                                    </path>
                                </g>
                            </g>
                        </svg>
                    </button>
                </div>`;
            document.getElementById(taskNumber).checked = object.arrStatus[i];

        }
        localStorage.setItem('object', JSON.stringify(object));
    }
    console.log('tasks updated');
}

document.getElementById('todoList').addEventListener('change', function (event) {
    if (event.target.type === 'checkbox') {
        changeStatus(event);
    }
});

function changeStatus(event) {
    console.log('changeStatus activated');
    let taskNumber = event.target.id;
    let object = JSON.parse(localStorage.getItem('object'));

    for (let i = 0; i < object.arrId.length; i++) {
        if (object.arrId[i] === taskNumber) {
            object.arrStatus[i] = !object.arrStatus[i];
            break;
        }
    }
    console.log(object.arrStatus);
    localStorage.setItem('object', JSON.stringify(object));
    console.log(JSON.stringify(object));
    console.log('status updated');
}