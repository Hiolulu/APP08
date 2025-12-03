import React, { useState } from 'react';
import { ShieldCheck, User, Lock, Mail, ChevronRight, Check, AlertCircle } from 'lucide-react';
import { MOCK_CURRENT_USER } from '../constants';

interface AuthProps {
  onLogin: (user: any) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [idInput, setIdInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // iOS Animation states
  const [step, setStep] = useState(1); // For registration flow

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      // Hardcoded credentials check as per requirement
      if ((idInput === '2403210228' || idInput === 'ljq') && passwordInput === 'ljq2025') {
        onLogin(MOCK_CURRENT_USER);
      } else {
        setError('账号或密码错误');
        setIsLoading(false);
      }
    }, 1200);
  };

  const handleRegister = () => {
    // Mock registration flow
    if (step < 3) {
        setStep(step + 1);
    } else {
        setIsLoading(true);
        setTimeout(() => {
            onLogin({ ...MOCK_CURRENT_USER, nickname: '新用户' });
        }, 1500);
    }
  };

  if (isLogin) {
    return (
      <div className="min-h-screen bg-[#F2F2F7] flex flex-col items-center justify-center p-6 font-sans">
        <div className="w-full max-w-sm animate-fade-in-up">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">欢迎使用信院论坛</h1>
            <p className="text-gray-500">连接每一位信院人</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="flex items-center px-4 py-3 border-b border-gray-100">
                <User size={20} className="text-gray-400 mr-3" />
                <input
                  type="text"
                  placeholder="手机号 / 学号 / 邮箱"
                  value={idInput}
                  onChange={(e) => setIdInput(e.target.value)}
                  className="flex-1 outline-none text-gray-900 placeholder-gray-400 bg-transparent h-8"
                />
              </div>
              <div className="flex items-center px-4 py-3">
                <Lock size={20} className="text-gray-400 mr-3" />
                <input
                  type="password"
                  placeholder="密码"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="flex-1 outline-none text-gray-900 placeholder-gray-400 bg-transparent h-8"
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center text-red-500 text-sm px-2 animate-shake">
                <AlertCircle size={16} className="mr-1" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full bg-blue-500 hover:bg-blue-600 active:scale-95 transition-all text-white font-semibold py-3.5 rounded-2xl shadow-lg shadow-blue-500/30 flex items-center justify-center ${isLoading ? 'opacity-80' : ''}`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                '登 录'
              )}
            </button>
            
            <div className="flex justify-between items-center text-sm text-blue-500 px-2">
                <button type="button" className="hover:opacity-70">忘记密码？</button>
                <button type="button" onClick={() => setIsLogin(false)} className="hover:opacity-70 font-medium">没有账号？前往注册</button>
            </div>
          </form>

          <div className="mt-12 text-center space-y-2">
            <div className="flex items-center justify-center space-x-2 text-xs text-gray-400">
                <ShieldCheck size={14} />
                <span>Token + Session 双层加密传输</span>
            </div>
            <p className="text-xs text-gray-400">
              登录即代表同意 <span className="text-blue-500">用户协议</span> 与 <span className="text-blue-500">隐私政策</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Registration Flow
  return (
    <div className="min-h-screen bg-[#F2F2F7] flex flex-col p-6 font-sans">
        <div className="flex items-center mb-8">
            <button onClick={() => {
                if (step > 1) setStep(step -1);
                else setIsLogin(true);
            }} className="text-blue-500 flex items-center">
                <span className="text-lg">Back</span>
            </button>
        </div>

        <div className="flex-1 max-w-sm mx-auto w-full">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {step === 1 && '身份验证'}
                {step === 2 && '设置密码'}
                {step === 3 && '完善资料'}
            </h2>

            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-6">
                {step === 1 && (
                    <div className="space-y-4">
                        <p className="text-gray-500 text-sm">请输入学号或校园邮箱进行身份核验。</p>
                        <div className="bg-gray-100 rounded-xl px-4 py-3 flex items-center">
                            <Mail size={20} className="text-gray-400 mr-3" />
                            <input className="bg-transparent outline-none flex-1" placeholder="学号 / 校园邮箱" />
                        </div>
                        <div className="flex gap-2">
                             <input className="bg-gray-100 rounded-xl px-4 py-3 outline-none flex-1" placeholder="验证码" />
                             <button className="bg-gray-200 text-gray-600 px-4 rounded-xl text-sm font-medium">获取</button>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-4">
                        <input type="password" className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none" placeholder="设置密码 (8位以上包含字母数字)" />
                        <input type="password" className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none" placeholder="确认密码" />
                        <div className="flex gap-1">
                            <div className="h-1 flex-1 bg-green-500 rounded-full"></div>
                            <div className="h-1 flex-1 bg-green-500 rounded-full"></div>
                            <div className="h-1 flex-1 bg-gray-200 rounded-full"></div>
                        </div>
                        <p className="text-xs text-gray-400">密码强度：中等</p>
                    </div>
                )}

                 {step === 3 && (
                    <div className="space-y-4 flex flex-col items-center">
                         <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-2 relative overflow-hidden group cursor-pointer">
                            {/* Simulate avatar upload */}
                            <img src="https://picsum.photos/seed/user_new/200/200" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" />
                            <span className="z-10 bg-black/30 p-1 rounded text-white text-xs">上传头像</span>
                         </div>
                        <input className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none" placeholder="昵称" defaultValue="信院萌新" />
                        <input className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none" placeholder="个性签名" />
                    </div>
                )}

                <button 
                    onClick={handleRegister}
                    className="w-full bg-blue-500 hover:bg-blue-600 active:scale-95 transition-transform text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-500/30 flex items-center justify-center"
                >
                    {step === 3 ? (isLoading ? '创建中...' : '完成注册') : '下一步'}
                    {step < 3 && <ChevronRight size={18} className="ml-1" />}
                </button>
            </div>
        </div>
    </div>
  );
};

export default Auth;
