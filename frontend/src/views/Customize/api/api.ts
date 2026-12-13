import { Requests } from '@/bridge'
import { RequestMethod } from '@/enums/app'
import { useAppSettingsStore } from '@/stores'
const bastUrl = 'https://admin.czvps.top/api'

export const captcha = async () => {
  const { headers: h, body: b } = await Requests({
    method: RequestMethod.Post,
    url: bastUrl + '/base/captcha',
    // headers: s.header.request,
    autoTransformBody: false,
    options: {
      Insecure: false,
      Timeout: 15,
    },
  })
 return JSON.parse(b)
  
}
  //  const data = {"username":"admin","password":"jhsdfi8521!@#$.","captcha":"353903","captchaId":"hVUej0g9uaXzq8oDOFCT","openCaptcha":true}

export const login = async (data: any) => {
  const { headers: h, body: b } = await Requests({
    method: RequestMethod.Post,
    url: bastUrl + '/base/login',
    headers: { 'Content-Type': 'application/json' },
    body: data,
    autoTransformBody: false,
    options: {
      Insecure: false,
      Timeout: 15,      
    },
  })
 return JSON.parse(b)
//   await fetch(bastUrl + '/base/login', {
//   method: 'POST',
//   headers: {
//     'Content-Type': 'application/json'
//   },
//   body: JSON.stringify(data)
// }) 
}
// https://admin.czvps.top/api/user/changePassword
export const changePassword = async (data: any) => {
  const appSettingsStore = useAppSettingsStore()
  const { headers: h, body: b } = await Requests({
    method: RequestMethod.Post,
    url: bastUrl + '/user/changePassword',
    headers: { 'Content-Type': 'application/json','x-token': appSettingsStore.app.userInfo.token },
    body: data,
    autoTransformBody: false,
    options: {
      Insecure: false,
      Timeout: 15,      
    },
  })
 return JSON.parse(b)

}