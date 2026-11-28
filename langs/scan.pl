use JSON::PP; opendir(my $d,"music"); my @l=sort grep{!/^\./}readdir $d; print encode_json(\@l),"
";
