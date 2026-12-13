function TopBar() {
    return (
        <header className="px-4 pt-4 md:px-8">
            <div className="mx-auto flex max-w-[1200px] items-center justify-between rounded-full bg-(--surface-card) py-2.5 pl-6 pr-3 shadow-(--shadow-sm)">
                <span className="text-xl font-bold tracking-[-0.02em] text-(--text-strong)">Planbase</span>
            </div>
        </header>
    );
}

export default TopBar;
