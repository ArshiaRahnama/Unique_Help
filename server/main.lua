local S       = UniqueHelpSettings
local VERSION = GetResourceMetadata(GetCurrentResourceName(), 'version', 0) or '?'

local function openFor(target, pageId)
    target = tonumber(target)
    if not target or not GetPlayerName(target) then return false end
    TriggerClientEvent('unique_help:open', target, pageId)
    return true
end

RegisterCommand(S.Command, function(source, args)
    if source == 0 then return end
    openFor(source, args[1])
end, false)

RegisterCommand(S.AdminCommand, function(source, args)
    UH.wait()
    if not UH.isAdmin(source) then return UH.notify(source, '~r~No permission / شما دسترسی ندارید', 'error') end
    if not args[1] then return UH.notify(source, '~r~/' .. S.AdminCommand .. ' [playerId] [pageId]', 'error') end

    if openFor(args[1], args[2]) then
        UH.notify(source, '~g~Help menu opened for ' .. args[1], 'success')
    else
        UH.notify(source, '~r~Player not found / بازیکن یافت نشد', 'error')
    end
end, false)

local function suggest(target)
    TriggerClientEvent('chat:addSuggestion', target, '/' .. S.Command, 'Open the game guide',
        { { name = 'id', help = 'page id (optional)' } })
end
CreateThread(function() Wait(1000) suggest(-1) end)
AddEventHandler('playerJoining', function() suggest(source) end)

exports('OpenHelpMenu', openFor)
exports('CloseHelpMenu', function(playerId)
    playerId = tonumber(playerId)
    if playerId and GetPlayerName(playerId) then TriggerClientEvent('unique_help:close', playerId) end
end)

local function welcome(id)
    if not S.Welcome or not id then return end
    SetTimeout(5000, function()
        if GetPlayerName(id) then UH.notify(id, S.WelcomeText) end
    end)
end
AddEventHandler('esx:playerLoaded', function(id) if UH.fw == 'esx' then welcome(id) end end)
AddEventHandler('QBCore:Server:PlayerLoaded', function(p)
    if UH.fw == 'qb' and p and p.PlayerData then welcome(p.PlayerData.source) end
end)
AddEventHandler('playerJoining', function() if UH.fw == 'standalone' then welcome(source) end end)

CreateThread(function()
    UH.wait()
    print(('^2[Unique_Help]^7 v%s ready'):format(VERSION))
end)
