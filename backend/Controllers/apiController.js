// In-memory data store (replace with a database later)
let dataStore = [];
let idCounter = 1;

exports.getData = (req, res) => {
    res.json({ success: true, data: dataStore });
};

exports.createData = (req, res) => {
    const newItem = { id: idCounter++, ...req.body };
    dataStore.push(newItem);
    res.status(201).json({ success: true, data: newItem });
};

exports.updateData = (req, res) => {
    const id = parseInt(req.params.id);
    const index = dataStore.findIndex(item => item.id === id);
    if (index === -1) return res.status(404).json({ error: 'Not found' });
    dataStore[index] = { ...dataStore[index], ...req.body };
    res.json({ success: true, data: dataStore[index] });
};

exports.deleteData = (req, res) => {
    const id = parseInt(req.params.id);
    dataStore = dataStore.filter(item => item.id !== id);
    res.json({ success: true, message: 'Deleted' });
};