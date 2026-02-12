
window.supa = supabase.createClient(
    "https://plwcsvntznpbvrvenywn.supabase.co",
    "sb_publishable_svhPz5cNkPdeHwzTsdAQug_mC1zcBT8"
);

let user;


window.addEventListener('DOMContentLoaded', async () => {
    const { data: { session } } = await window.supa.auth.getSession();
    if (!session) {
        alert("Please login first!");
        window.location.href = "index.html";
        return;
    }
    user = session.user;
    fetchTasks();
});


window.addTask = async function() {
    const title = document.getElementById('taskInput').value.trim();
    if (!title) return alert("Enter a task!");

    const { error } = await window.supa
        .from('"To-do-list"')
        .insert([{ user_id: user.id, title, is_complete: false }]);

    if (error) return alert(error.message);
console.log(taskInput.value)
    document.getElementById('taskInput').value = '';
    fetchTasks();
}


window.fetchTasks = async function() {
    const { data, error } = await window.supa
        .from('"To-do-list"')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: true });

    if (error) return alert(error.message);

    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    data.forEach(task => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.innerHTML = `
            <span id="title-${task.id}" style="text-decoration:${task.is_complete ? 'line-through' : 'none'}">
                ${task.title}
            </span>
            <div>
                <button class="btn btn-sm btn-primary me-1" onclick="editTask('${task.id}', '${task.title}')">✏️</button>
                <button class="btn btn-sm btn-success me-1" onclick="toggleComplete('${task.id}', ${task.is_complete})">✔</button>
                <button class="btn btn-sm btn-danger" onclick="deleteTask('${task.id}')">🗑</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}


window.editTask = async function(taskId, currentTitle) {
    const newTitle = prompt("Edit your task:", currentTitle);
    if (!newTitle || newTitle.trim() === currentTitle) return;
    const { error } = await window.supa
        .from('"To-do-list"')
        .update({ title: newTitle.trim() })
        .eq('id', taskId);
    if (error) return alert(error.message);
    fetchTasks();
}

// 🔹 Toggle Complete
window.toggleComplete = async function(taskId, currentStatus) {
    const { error } = await window.supa
        .from('"To-do-list"')
        .update({ is_complete: !currentStatus })
        .eq('id', taskId);
    if (error) return alert(error.message);
    fetchTasks();
}

// 🔹 Delete Task
window.deleteTask = async function(taskId) {
    const { error } = await window.supa
        .from('"To-do-list"')
        .delete()
        .eq('id', taskId);
    if (error) return alert(error.message);
    fetchTasks();
}

// 🔹 Logout
window.logout = async function() {
    await window.supa.auth.signOut();
    window.location.href = "index.html";
}
