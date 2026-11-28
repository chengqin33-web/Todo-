'use strict';

const todoInput = document.getElementById('todo-input');
const addButton = document.getElementById('add-button');
const todoList = document.getElementById('todo-list');

// リストに追加する処理
function addTask() {
  const taskText = todoInput.value.trim();

  // 空のままなら何もしない
  if (taskText === '') {
    return;
  }

  // 新しいリスト項目を作る
  const listItem = document.createElement('li');
  listItem.className = 'todo-item';

  // 文字部分を作る（クリックで取り消し線）
  const textSpan = document.createElement('span');
  textSpan.className = 'todo-text';
  textSpan.textContent = taskText;
  textSpan.addEventListener('click', () => {
    textSpan.classList.toggle('completed');
  });

  // 削除ボタンを作る
  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-button';
  deleteButton.textContent = '削除';
  deleteButton.addEventListener('click', () => {
    listItem.remove();
  });

  // 画面に追加する
  listItem.appendChild(textSpan);
  listItem.appendChild(deleteButton);
  todoList.appendChild(listItem);

  // 入力欄を空にして、すぐ次を入力できるようにする
  todoInput.value = '';
  todoInput.focus();
}

// 追加ボタンを押したとき
addButton.addEventListener('click', addTask);

// Enterキーを押したとき（日本語変換の確定時は除く）
todoInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.isComposing) {
    addTask();
  }
});