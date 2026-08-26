module.exports.audit = (event, data) => console.log(JSON.stringify({ event, ...data }));
