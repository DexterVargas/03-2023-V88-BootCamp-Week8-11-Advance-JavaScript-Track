$(document).ready(() => {   
    $(document).on('submit','form', function(){
       $.post($(this).attr('action'),$(this).serialize(), function(res) {
            console.log(res);
            $('.player-container').html(res);
        });
        return false;
    });
    $(document).on('change', 'input',function (data) {
        $(this).parent().submit();
    });
    $('form').submit();
});