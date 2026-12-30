# Speaks each line with a free Piper voice, 10 at a time. Clips are cached by text, so reruns only do what changed.
require 'digest'; require 'fileutils'
T = ARGV[0]; C = "#{T}/clips"; FileUtils.mkdir_p C
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
V = { 'm' => 'thorsten-medium', 'f' => 'kerstin-low' }
q = Queue.new
IO.popen([JSC, 'tools/list.js'], external_encoding: 'UTF-8').read.split("\n").uniq.each { |l|
  _, v, t = l.split("\t"); f = "#{C}/#{Digest::MD5.hexdigest(v + t)}.wav"; q << [v, t, f] unless File.size?(f) }
puts "to record: #{q.size}"
bad = Queue.new
10.times.map { Thread.new { while (j = (q.pop(true) rescue nil))
  v, t, f = j; m = "#{T}/voices/vits-piper-de_DE-#{V[v]}"; t = t =~ /[.!?]$/ ? t : t + '.'
  system("#{T}/engine/bin/sherpa-onnx-offline-tts", "--vits-model=#{m}/de_DE-#{V[v]}.onnx", "--vits-tokens=#{m}/tokens.txt", "--vits-data-dir=#{m}/espeak-ng-data", '--num-threads=1', '--vits-length-scale=1.12', "--output-filename=#{f}", t, out: '/dev/null', err: '/dev/null')
  bad << t unless File.size?(f)
end } }.each(&:join)
puts "failed: #{bad.size}"; puts bad.pop until bad.empty?
