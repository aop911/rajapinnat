const express = require('express');
const app = express();

app.get('/',
    function(request, response){
        response.send('Hello World');
    }
);

app.listen(3000,
    function() {
        console.log('Server running on port 3000');
    }
);
app.get('/example',
    function(request,response){
        response.send('I am example');
        console.log('I am example');
    }
);
app.get('/example/:name',
    function(request,response){
        response.send('Hello '+request.params.name);
    }
);
app.get('/sum/:a/:b', function(request, response) {

    let a = Number(request.params.a);
    let b = Number(request.params.b);

    response.send('Summa: ' + (a + b));
});
module.exports = router;