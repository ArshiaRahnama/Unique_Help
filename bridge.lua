UH = { ready = false, fw = 'standalone', core = nil }

local S        = UniqueHelpSettings
local isServer = IsDuplicityVersion()

local function up(res)
    if not res then return false end
    local st = GetResourceState(res)
    return st == 'started' or st == 'starting'
end

local function getESX()
    local core
    if up(S.ESXResource) then
        local ok, obj = pcall(function() return exports[S.ESXResource]:getSharedObject() end)
        if ok then core = obj end
    end
    if not core then TriggerEvent(S.ESXEvent, function(obj) core = obj end) end
    return core
end

local function getQB()
    local ok, obj = pcall(function() return exports[S.QBResource]:GetCoreObject() end)
    return ok and obj or nil
end

CreateThread(function()
    local want, waited = (S.Framework or 'auto'):lower(), 0
    while true do
        local fw = want
        if fw == 'auto' then
            fw = (up(S.QBResource) and 'qb') or (up(S.ESXResource) and 'esx') or (up('essentialmode') and 'esx') or nil
        end
        if fw == 'standalone' then break end
        if fw == 'qb'  then local c = getQB()  if c then UH.fw, UH.core = 'qb',  c break end end
        if fw == 'esx' then local c = getESX() if c then UH.fw, UH.core = 'esx', c break end end

        waited = waited + 250
        if waited >= (S.FrameworkTimeout or 15000) then break end
        Wait(250)
    end
    UH.ready = true
    print(('^2[Unique_Help]^7 framework: ^3%s^7 (%s)'):format(UH.fw, isServer and 'server' or 'client'))
end)

function UH.wait() while not UH.ready do Wait(50) end end

if not isServer then

    function UH.jobs()
        local jobs, pd = {}, nil
        if UH.fw == 'esx' then
            pd = UH.core.GetPlayerData()
            if pd then
                if pd.job  and pd.job.name  then jobs[#jobs + 1] = pd.job.name end
                if pd.job2 and pd.job2.name then jobs[#jobs + 1] = pd.job2.name end
            end
        elseif UH.fw == 'qb' then
            pd = UH.core.Functions.GetPlayerData()
            if pd then
                if pd.job  and pd.job.name  then jobs[#jobs + 1] = pd.job.name end
                if pd.gang and pd.gang.name then jobs[#jobs + 1] = pd.gang.name end
            end
        end
        if #jobs == 0 then jobs[1] = 'unemployed' end
        return jobs
    end

    function UH.isIncapacitated(ped)
        if IsEntityDead(ped) or IsPedCuffed(ped) then return true end
        if UH.fw == 'qb' then
            local pd = UH.core.Functions.GetPlayerData()
            local m = pd and pd.metadata
            if m and (m.isdead or m.inlaststand or m.ishandcuffed) then return true end
        end
        return false
    end
else
    local function plain(msg) return (tostring(msg):gsub('~%a~', ''):gsub('\n', ' ')) end

    function UH.notify(src, msg, kind)
        if src == 0 then print('[Unique_Help] ' .. plain(msg)) return end
        kind = kind or 'inform'
        if S.Notify == 'ox_lib' then
            TriggerClientEvent('ox_lib:notify', src, { description = plain(msg), type = kind })
        elseif UH.fw == 'qb' and S.Notify ~= 'native' then
            TriggerClientEvent('QBCore:Notify', src, plain(msg), kind == 'inform' and 'primary' or kind)
        elseif UH.fw == 'esx' and S.Notify ~= 'native' then
            local x = UH.core.GetPlayerFromId(src)
            if x then x.showNotification(msg) end
        else
            TriggerClientEvent('unique_help:notify', src, msg)
        end
    end

    function UH.isAdmin(src)
        if src == 0 then return true end
        if S.AdminAce and IsPlayerAceAllowed(src, S.AdminAce) then return true end

        if UH.fw == 'esx' then
            local x = UH.core.GetPlayerFromId(src)
            local group = x and x.getGroup()
            for _, g in ipairs(S.AdminGroups) do if g == group then return true end end
        elseif UH.fw == 'qb' then
            for _, g in ipairs(S.AdminGroups) do
                if UH.core.Functions.HasPermission(src, g) then return true end
            end
        end
        return false
    end
end
