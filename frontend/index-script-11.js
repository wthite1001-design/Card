(function () {
    const controls = ['playerCount', 'opponent', 'difficulty'];
    function refresh(select) {
        const output = select.parentElement.querySelector('.fc-select-value');
        if (output)
            output.textContent = select.options[select.selectedIndex]?.textContent || '請選擇';
    }
    for (const id of controls) {
        const select = document.getElementById(id);
        if (!select)
            continue;
        refresh(select);
        select.addEventListener('change', () => refresh(select));
        select.addEventListener('input', () => refresh(select));
    }
})();
