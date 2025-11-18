import request from "./request";

export const getTableData = () => {
    return request({
        url: '/api/home/getTableData'  // 注意：修正了 URL 中的空格
    })
}


export const getCountData = () => {
    return request({
        url: '/api/home/getCountData'
    })
}


export const getChartData = () => {
    return request({
        url: '/api/home/getChartData'
    })
}

export const getUserData = (data) => {
    return request({
        url: '/user/getUserData',
        method: 'get', // 明确指定方法
        data, // 使用 params 而不是 data
    })
}

export const deleteUser = (params) => {
    return request({
        url: '/user/deleteUser',
        method: 'get',
        data: params
    })
}

export const addUser = (params) => {
    return request({
        url: '/user/addUser',
        method: 'post',
        data: params
    })
}


export const editUser = (params) => {
    return request({
        url: '/user/editUser',
        method: 'post',
        data: params
    })
}

export const getMenu = (params) => {
    return request({
        url: '/permission/getMenu',
        method: 'post',
        data: params
    })
}