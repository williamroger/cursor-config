export function Appbar() {
    return (
        <div className="fixed right-4 top-4 flex items-center gap-4">
          <ThemeSwitcher />

          <Tooltip content="Sair">
            <Button variant="secondary" size="icon" className="rounded-full">
              <LogOutIcon className='w4 h-4' />
            </Button>
          </Tooltip>
        </div>
    )
}