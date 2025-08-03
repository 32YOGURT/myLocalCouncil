$(function() {
    $("#year").append(`<option value="none">=== 선택 ===</option>`)
    for (let i = 2025; i >= 2009; i--){
        $("#year").append("<option value='"+ i +"'>"+ i + " 년" +"</option>");
	}
})

function onStateChange() {
    if ($("#year").val() !== 'none') {
        $.ajax({
            type: "GET",
            url: "/data-fetch",
            data: {
                'year' : $("#year").val(),
                'wa_laf_hg_nm' : $("#state").val()
            },
            success: function(response){
                $("#government").empty()
                dataArray = response['NTASEX']['1']['row']
                nameOfGovernment = new Set()
                for (let data of dataArray) {
                    nameOfGovernment.add(data['laf_hg_nm'])
                }

                for (let g of nameOfGovernment) {
                    $("#government").append(`<option value=${g}> ${g} </option>`)
                }
            },
            error: function(response) {
                console.log(`error : ${response}`)
            },
        })
    }
}

function onGovernmentChange() {
    $.ajax({
        type: "GET",
        url: "/data-table",
        data: {
            'year': $("#year").val(),
            'wa_laf_hg_nm': $("#state").val(),
            'laf_hg_nm': $("#government").val()
        },
        success: function(response){
            if (response['redirect_url']) {
                window.location.href = response['redirect_url']
            }
        },
        error: function(response) {
            console.log(`error in gover: ${response}`)
        },
    })
}