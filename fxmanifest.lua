fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'Arshia Rahnama (https://arshiahub.ir)'
license 'AGPL-3.0-or-later'
description 'Unique_Help - multi-framework game guide menu (ESX / QBCore)'
version '2.4.0'
repository 'https://github.com/ArshiaRahnama'

ui_page 'ui/index.html'

shared_scripts {
    'settings.lua',
    'bridge.lua',
}

client_scripts {
    'locales/en.lua',
    'config.lua',
    'client/main.lua',
}

server_scripts {
    'server/main.lua',
}

files {
    'ui/**',
}
