export function Home(){
    return(
    <div className="fire-shell grid min-h-screen place-items-center px-4">
        <div className="fire-panel max-w-lg rounded-3xl p-8 text-center">
            <span className="inline-flex rounded-full bg-fire-100 px-3 py-1 text-xs font-black uppercase text-fire-700">
                Área pública
            </span>
            <h1 className="mt-4 text-3xl font-black text-rescue-ink">Você está deslogado</h1>
            <p className="mt-2 font-medium text-slate-600">Faça login para acessar os postos de atendimento.</p>
        </div>
    </div>
    )
}
