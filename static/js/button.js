export async function fetchTimeSeriesData(year, state, government) {
    let newObj = Object.create(null);

    for (let y = year; y > year - 5; y--) {
        const response = await $.ajax({
            type: "GET",
            url: "/data-fetch",
            data: {
                'year': y,
                'wa_laf_hg_nm': state,
                'laf_hg_nm': government,
            }
        }); 
        
        const res = response['NTASEX']['1']['row']
        newObj = {...newObj, [y]: res};
    }

    return { newObj };
}

export async function fetchRegionalData(year, state, government) {
    const response = await $.ajax({
        type: "GET",
        url: "/data-fetch",
        data: {
            'year': year,
            'wa_laf_hg_nm': state,
        }
    });

    return response['NTASEX']['1']['row'];
}