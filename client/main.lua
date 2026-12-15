local S         = UniqueHelpSettings
local APP       = GetCurrentResourceName()
local IMG_DIR   = 'ui/img/guides/'
local isOpen    = false
local lastOpen  = 0
local prepared  = nil
local exists    = {}

local function dbg(...) if S.Debug then print('^3[Unique_Help]^7', ...) end end

local function fileExists(path)
    if exists[path] == nil then exists[path] = LoadResourceFile(APP, path) ~= nil end
    return exists[path]
end

local function imageOk(rel)
    return type(rel) == 'string' and rel ~= '' and fileExists(IMG_DIR .. rel)
end

local function copy(t) local o = {} for k, v in pairs(t) do o[k] = v end return o end

local function prepareConfig()
    local LE = UniqueHelpLocaleEn or { menu = {}, pages = {} }
    local out, missing = { menu = {}, content = {} }, 0
    for i, m in ipairs(UniqueHelp.menu) do
        local c = copy(m); c.title_en = LE.menu[m.id]; out.menu[i] = c
    end

    for group, pages in pairs(UniqueHelp.content) do
        out.content[group] = {}
        for _, page in ipairs(pages) do
            local p = copy(page)
            local L = LE.pages[page.id]
            if L then p.title_en, p.shortDis_en, p.search_en = L[1], L[2], L[1] .. ' ' .. L[2] end
            p.icon  = imageOk(page.icon) and ('img/guides/' .. page.icon) or S.DefaultIcon
            p.video = (type(page.video) == 'string' and S.EnableVideos) and ('media/' .. page.video) or false
            p.audio = (type(page.audio) == 'string' and S.EnableVideos) and ('media/' .. page.audio) or false

            p.image = {}
            for _, img in ipairs(page.image or {}) do
                local e = copy(img)
                if e.url then
                    if imageOk(e.url) then e.url = 'img/guides/' .. e.url
                    else e.url = nil missing = missing + 1 end
                end
                if e.url or e.text or e.btn then p.image[#p.image + 1] = e end
            end
            out.content[group][#out.content[group] + 1] = p
        end
    end
    dbg(('config آماده شد - %d عکس پیدا نشد'):format(missing))
    return out
end

local function setOpen(state)
    isOpen = state
    SetNuiFocus(state, state)
    if S.BlurBackground then
        if state then TriggerScreenblurFadeIn(200) else TriggerScreenblurFadeOut(200) end
    end
end

local function openMenu(defaultId)
    if isOpen then return end
    local now = GetGameTimer()
    if now - lastOpen < S.Cooldown then return end

    if not UH.ready then return end
    if S.BlockWhenDead and UH.isIncapacitated(PlayerPedId()) then return end

    lastOpen = now
    prepared = prepared or prepareConfig()
    setOpen(true)
    SendNUIMessage({
        app = APP, method = 'open',
        data = { allowed = UH.jobs(), helpConfig = prepared, defaultId = defaultId, ui = S.UI },
    })
end

local function closeMenu()
    if not isOpen then return end
    setOpen(false)
    SendNUIMessage({ app = APP, method = 'close' })
end

RegisterNetEvent('unique_help:open', openMenu)
RegisterNetEvent('unique_help:close', closeMenu)

RegisterNetEvent('unique_help:notify', function(msg)
    BeginTextCommandThefeedPost('STRING')
    AddTextComponentSubstringPlayerName(msg)
    EndTextCommandThefeedPostTicker(false, false)
end)

RegisterNUICallback('close', function(_, cb)
    if isOpen then setOpen(false) end
    cb({})
end)

if S.OpenKey then
    RegisterCommand('+uniquehelp', function() openMenu() end, false)
    RegisterCommand('-uniquehelp', function() end, false)
    RegisterKeyMapping('+uniquehelp', 'باز کردن راهنمای بازی', 'keyboard', S.OpenKey)
end

CreateThread(function()
    while true do
        if isOpen then
            Wait(0)
            if IsControlJustReleased(0, 200) or IsDisabledControlJustReleased(0, 200) then
                Wait(300)
                closeMenu()
            end
        else
            Wait(500)
        end
    end
end)

AddEventHandler('onResourceStop', function(res)
    if res == APP and isOpen then
        SetNuiFocus(false, false)
        if S.BlurBackground then TriggerScreenblurFadeOut(0) end
    end
end)

exports('open',   openMenu)
exports('close',  closeMenu)
exports('isOpen', function() return isOpen end)
