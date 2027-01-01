# Packs all clips made by speak.py into audio/<pack>.mp3 plus audio/index.json, eight packs at a time.
# ruby tools/pack.rb WORKDIR   (WORKDIR also holds lame.min.js)
require 'digest'; require 'json'
T = ARGV[0]; JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
VOICE = { 'f' => 1, 'm' => 5 }
packs = Hash.new { |h, k| h[k] = [] }
IO.popen([JSC, 'tools/list.js'], external_encoding: 'UTF-8').read.split("\n").each { |l| p, v, t = l.split("\t"); packs[p] << "#{T}/clips3/#{Digest::MD5.hexdigest("#{VOICE[v]}|#{p =~ /\Ax?h\d/ ? 'exam' : 'study'}|#{t}")}.wav" }
missing = packs.values.flatten.reject { |f| File.size?(f) }; abort "missing clips: #{missing.size}" if missing.any?
q = Queue.new; packs.each { |x| q << x }; idx = {}
8.times.map { Thread.new { while (j = (q.pop(true) rescue nil)); k, fs = j; lf = "#{T}/#{k}.txt"; File.write(lf, fs.join("\n"))
  r = IO.popen([JSC, 'tools/pack.js', '--', lf, "audio/#{k}.mp3", "#{T}/lame.min.js"], err: [:child, :out]).read
  idx[k] = JSON.parse(r) rescue puts("FAILED #{k}: #{r[0, 300]}") end } }.each(&:join)
File.write('audio/index.json', JSON.generate(packs.keys.map { |k| [k, idx[k]] }.to_h)); puts "packs: #{idx.size}/#{packs.size}"
