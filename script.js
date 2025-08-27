function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();
  if (taskText === "") return;

  let li = document.createElement("li");
  li.textContent = taskText;

  // Complete button
  let doneBtn = document.createElement("button");
  doneBtn.textContent = "✔";
  doneBtn.onclick = () => li.style.textDecoration = "line-through";

  // Delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.onclick = () => li.remove();

  li.appendChild(doneBtn);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}
