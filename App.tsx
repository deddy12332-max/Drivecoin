<div className="grid grid-cols-3 gap-3">
                {CATEGORIES[txType].map(cat => {
                  const Icon = cat.icon;
                  return (
                    <button key={cat.id} onClick={() => handleCategoryClick(cat.id)} className={p-4 rounded-2xl flex flex-col items-center justify-center gap-2 active:scale-90 transition-transform shadow-sm group border ${isDarkMode ? 'bg-zinc-900 border-zinc-800 hover:border-zinc-700' : 'bg-white border-zinc-100 hover:border-zinc-200'}}>
                      <div className={w-10 h-10 rounded-full flex items-center justify-center text-white ${cat.color}}>
                        <Icon size={20} className="anim-float" />
                      </div>
                      <span className="text-[10px] font-bold text-zinc-500 text-center leading-tight">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* PILIHAN CASH ATAU SALDO KHUSUS TARIF ORDER */}
          {step === 3 && (
            <div className="p-6 flex-1 flex flex-col justify-center items-center gap-5">
              <div className="text-center">
                <p className="text-sm font-bold text-zinc-400 mb-1">METODE PEMBAYARAN ORDER</p>
                <p className="text-xs text-zinc-500 max-w-xs">Tentukan apakah pemasukan Tarif Order ini didapatkan dalam bentuk tunai atau saldo digital.</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                {/* OPSI TUNAI / CASH */}
                <button 
                  onClick={() => finalizeTransaction(selectedCategory, 'Cash')}
                  className={p-6 rounded-3xl flex flex-col items-center justify-center gap-3 border shadow-sm active:scale-95 transition-transform group ${
                    isDarkMode ? 'bg-zinc-900 border-zinc-800 hover:border-emerald-500/50' : 'bg-white border-zinc-200 hover:border-emerald-500/50'
                  }}
                >
                  <div className="w-14 h-14 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Coins size={28} className="anim-float" />
                  </div>
                  <span className="text-xs font-bold">Uang Tunai (Cash)</span>
                </button>

                {/* OPSI SALDO */}
                <button 
                  onClick={() => finalizeTransaction(selectedCategory, 'Saldo')}
                  className={p-6 rounded-3xl flex flex-col items-center justify-center gap-3 border shadow-sm active:scale-95 transition-transform group ${
                    isDarkMode ? 'bg-zinc-900 border-zinc-800 hover:border-blue-500/50' : 'bg-white border-zinc-200 hover:border-blue-500/50'
                  }}
                >
                  <div className="w-14 h-14 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CreditCard size={28} className="anim-spin-slow" style={{ animationDuration: '10s' }} />
                  </div>
                  <span className="text-xs font-bold">Saldo Aplikasi</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

`
