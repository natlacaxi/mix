local t={} for n in io.popen('ls music'):lines() do t[#t+1]='"'..n..'"' end print('['..table.concat(t,',')..']')
