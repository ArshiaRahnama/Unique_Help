UniqueHelpSettings = {

    Framework        = 'auto',
    ESXResource      = 'es_extended',
    ESXEvent         = 'esx:getSharedObject',
    QBResource       = 'qb-core',
    FrameworkTimeout = 15000,

    Notify           = 'auto',

    Command        = 'help',
    AdminCommand   = 'openhelp',
    AdminGroups    = { 'admin', 'superadmin', 'mod', 'owner', 'god' },
    AdminAce       = 'unique_help.admin',

    OpenKey        = 'F10',
    Cooldown       = 1500,

    BlurBackground = true,
    CloseOnBackdrop= true,
    BlockWhenDead  = true,
    EnableVideos   = false,
    DefaultIcon    = 'img/icon.png',

    UI = {
        brand         = 'Unique Help',
        title         = 'به راهنمای بازی خوش آمدید',
        subtitle      = 'هر چیزی که برای شروع و حرفه‌ای شدن نیاز دارید، اینجاست.',
        theme         = 'gold',
        scale         = 1.0,
        showFavorites = true,
        showRecent    = true,
        recentLimit   = 8,
        language      = 'fa',
        languages     = { 'fa', 'en' },
        title_en      = 'Welcome to the game guide',
        subtitle_en   = 'Everything you need to get started and go pro is right here.',
    },

    Welcome        = false,
    WelcomeText    = '~g~به Unique خوش آمدید!~s~\nبرای راهنما از کامند ~y~/help~s~ استفاده کنید',

    Debug          = false,
}
