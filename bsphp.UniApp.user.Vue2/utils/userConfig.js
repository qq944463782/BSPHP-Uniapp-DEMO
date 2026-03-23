/**
 * 【账号模式】接口地址与密钥，须与 BSPHP 后台「当前应用」完全一致。
 * 本文件为演示默认配置；上线前请改为你的应用 appid、m、密钥与 RSA。
 */
export const USER_CFG = {
	
	//服务器地址
  url:
    'https://demo.bsphp.com/AppEn.php?appid=8888888&m=95e87faf2f6e41babddaef60273489e1&lang=0',
	
	//通信认证Key
  mutualKey: '6600cfcd5ac01b9bb3f2460eb416daa8',
  
  //服务器私钥
  serverPrivateKey:
    'MIIEqAIBADANBgkqhkiG9w0BAQEFAASCBJIwggSOAgEAAoH+DEr7H5BhMwRA9ZWXVftcCWHznBdl0gQBu5617qSe9in+uloF1sC64Ybdc8Q0JwQkGQANC5PnMqPLgXXIfnl7/LpnQ/BvghQI5cr/4DEezRKrmQaXgYfXHL3woVw7JIsLpPTGa7Ar9S6SEH8RcPIbZjlPVRZPwV3RgWgox2/4lkXsmopqD+mEtOI/ntvti147nEpK2c7cdtCU5M2hQSlIXsTWvri88RTYJ/CtopBOXarUkNBfpWGImiYGsmbZI+YZ6uU0wSYlq8huu+pkTseUUiymzmv8Rpg3coi7YU+pszvB9wnQ1Rz6Z/B6Z3WN7d6OP7f9w0Q0WvgrsKcEJhMCAwEAAQKB/gHa5t6yiRiL0cm902K0VgVMdNjfZww0cpZ/svDaguqfF8PDhhIMb6dNFOo9d6lTpKbpLQ7MOR2ZPkLBJYqAhsdy1dac2BcHMviKk+afQwirgp3LMt3nQ/0gZMnVA0/Wc+Fm1vK1WUzcxEodAuLKhnv8tg4fGdYSdGVU9KJ0MU1bKQZXv0CAIhJYWsiCa5y5bFO7K+ia+UIVBHcvITQLzlgEm+Z/X6ye5cws4pWbk8+spsBDvweb5jpelbkCYs5C5TRNIWXk7+QxTXTg1vrcsmZRcmpRJq7sOd3faZltNHTIlB3HhWnsf47Bz334j9RtU8iqonbuBmcnYbD3+bvBAn891RGdAl+rVU/sJ2kPXmV4eqJOwJfbi8o1WYDp4GcK0ThjrZ1pmaZMj2WTjb3QX1VUoi+7l3389KzzDn0VXLKXZvGxmLikA1FWuuLUmwfNTxyxtGTBVeZCEaQ2lEJuaDGsK0oLi4Bo8ELfQw6JFK7jlgtTlflcYcul99P9BThDAn8y5TpSQy8/07LCgMMZOgJomYzQUmd14Zn2VQLH1u1Z4v2CPlOzGanDt7mmGZCew7iMSO1P0TrwDIreKzYyERuVvZti/IFHH1+J1hAbvk9SJGmdt46W5lyIp3xjdR2QmiK+hSsc8HF9R+zPaSe9yGA8+FwxLRfo0snGP3MC3aXxAn4n2iyABgejZlkc3EnanfzIqkHygC9gUbkCqa1tEDVZw3+Uv1G1vlJxBftyHuk4ZDmbUu1w+zM41nqiLbRxEE4LR06AKO7Yx0qlm86XOVTN/y9/WcWW1saRzs0IYIZwordhQIV463DYMgLn41B7Cdmu1gZ22TLfWCjpz9HSQosCfwMJu9l9OSzOLjV+CidPVyV3RPiKcrKOrOoPWQMkyTY8XnWP0t82APQ121cW35Mai8GT+NZy3tnFZeStH6cNbmAZ2VSnTfA45zMLHBsL2SBGHCfV9ST8yzk9BifJreIb0UceG9y2XY/k4zXeSQkDFPuOt7IXxv2W14SF9Q+Ou4ECfzfRP1hXPwq2w4YJ8sLmqWJT+3aMDucei5MJEAJNifZWhdW0GIrlKRSbhIgLAunxq+KK+mAPqqWw7Prsa21JbXSe3gugusu5d6ESURvLENRKI+Pp9TgRESsydeLy8VcPKRJ5/Ct7/p6QB3A+7F/iPNE2GagGffG9i7e+OdcToYQ=',
  
  //客户端公钥
  clientPublicKey:
    'MIIBHjANBgkqhkiG9w0BAQEFAAOCAQsAMIIBBgKB/g26m2hYtESqcKW+95Lr+PfCd4bwHW2Z+mM0/vcKQ5j/ZGMigqkgl3QXCEcsCaw0KFSmqAPtLbrl6p5Sp+ZUSYEYQhSxAajE5qRCd3k0r/MIQQanBaOALkP71/u6U2SZhrTXd05n1wQo6ojMH/xVunBOFOa/Eon/Y5FVh6GiJpwwDkFzTlnecmff7Y+VDqRhZ7vu2CQjApOx23N6DiFEmVZYEb/efyASngoZ+3A/DSB5cwbaYVZ21EhPe/GNcwtUleFHn+d4vb0cvolO3Gyw6ObceOT/Q7E3k8ejIml6vPKzmRdtw0FXGOJTclx1CjShRDfXoUjFGyXHy3sZs9VLAgMBAAE=',
  
  //图片验证码低着头
  codeUrlPrefix: 'https://demo.bsphp.com/index.php?m=coode&sessl='
}

export const USER_INFO_FIELDS = [
  { raw: 'UserName', displayName: '用户名称' },
  { raw: 'UserUID', displayName: '用户UID' },
  { raw: 'UserReDate', displayName: '激活时间' },
  { raw: 'UserReIp', displayName: '激活时Ip' },
  { raw: 'UserIsLock', displayName: '用户状态' },
  { raw: 'UserLogInDate', displayName: '登录时间' },
  { raw: 'UserLogInIp', displayName: '登录Ip' },
  { raw: 'UserVipDate', displayName: '到期时' },
  { raw: 'UserKey', displayName: '绑定特征' },
  { raw: 'Class_Nane', displayName: '用户分组名称' },
  { raw: 'Class_Mark', displayName: '用户分组别名' },
  { raw: 'UserQQ', displayName: '用户QQ' },
  { raw: 'UserMAIL', displayName: '用户邮箱' },
  { raw: 'UserPayZhe', displayName: '购卡折扣' },
  { raw: 'UserTreasury', displayName: '是否代理' },
  { raw: 'UserMobile', displayName: '电话' },
  { raw: 'UserRMB', displayName: '帐号金额' },
  { raw: 'UserPoint', displayName: '帐号积分' },
  { raw: 'Usermibao_wenti', displayName: '密保问题' },
  { raw: 'UserVipWhether', displayName: 'vip是否到期' },
  { raw: 'UserVipDateSurplus_DAY', displayName: '到期倒计时-天' },
  { raw: 'UserVipDateSurplus_H', displayName: '到期倒计时-时' },
  { raw: 'UserVipDateSurplus_I', displayName: '到期倒计时-分' },
  { raw: 'UserVipDateSurplus_S', displayName: '到期倒计时-秒' }
]

export const MIBAO_QUESTIONS = [
  '你最喜欢的颜色？',
  '你母亲的名字？',
  '你父亲的名字？',
  '你的出生地？',
  '你最喜欢的食物？',
  '你的小学名称？',
  '自定义问题'
]
