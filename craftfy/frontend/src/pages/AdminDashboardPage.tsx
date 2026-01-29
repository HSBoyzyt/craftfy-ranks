import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetAnalyticsData, useIsCallerAdmin, useGetCallerUserProfile } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import Footer from '@/components/Footer';
import InteractiveParticleBackground from '@/components/InteractiveParticleBackground';
import ProfileSetupModal from '@/components/ProfileSetupModal';
import { ArrowLeft, ShieldAlert, Database, Search, ArrowUpDown, ArrowUp, ArrowDown, TrendingUp, Calendar, Package, AlertCircle, Loader2 } from 'lucide-react';

type SortField = 'id' | 'username' | 'discordId' | 'whatsappNumber' | 'timestamp';
type SortDirection = 'asc' | 'desc';

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const { data: isAdmin, isLoading: adminCheckLoading, error: adminError } = useIsCallerAdmin();
  const { data: analyticsData, isLoading: analyticsLoading, error: analyticsError, refetch: refetchAnalytics } = useGetAnalyticsData();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('timestamp');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [isVisible, setIsVisible] = useState(false);

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1_000_000);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDayKey = (dayKey: string) => {
    const days = parseInt(dayKey);
    const date = new Date(days * 24 * 60 * 60 * 1000);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric'
    });
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedSubmissions = useMemo(() => {
    if (!analyticsData?.submissions) return [];

    let filtered = analyticsData.submissions.filter(([_, submission]) => {
      const query = searchQuery.toLowerCase();
      const dateStr = formatDate(submission.timestamp).toLowerCase();
      return (
        submission.username.toLowerCase().includes(query) ||
        submission.discordId.toLowerCase().includes(query) ||
        submission.whatsappNumber.toLowerCase().includes(query) ||
        dateStr.includes(query)
      );
    });

    filtered.sort((a, b) => {
      const [idA, submissionA] = a;
      const [idB, submissionB] = b;

      let compareValue = 0;

      switch (sortField) {
        case 'id':
          compareValue = Number(idA) - Number(idB);
          break;
        case 'username':
          compareValue = submissionA.username.localeCompare(submissionB.username);
          break;
        case 'discordId':
          compareValue = submissionA.discordId.localeCompare(submissionB.discordId);
          break;
        case 'whatsappNumber':
          compareValue = submissionA.whatsappNumber.localeCompare(submissionB.whatsappNumber);
          break;
        case 'timestamp':
          compareValue = Number(submissionA.timestamp) - Number(submissionB.timestamp);
          break;
      }

      return sortDirection === 'asc' ? compareValue : -compareValue;
    });

    return filtered;
  }, [analyticsData?.submissions, searchQuery, sortField, sortDirection]);

  const sortedDailyCounts = useMemo(() => {
    if (!analyticsData?.dailyCounts) return [];
    return [...analyticsData.dailyCounts].sort((a, b) => {
      return parseInt(b[0]) - parseInt(a[0]);
    });
  }, [analyticsData?.dailyCounts]);

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ArrowUpDown className="ml-2 h-4 w-4 opacity-50 transition-all duration-300" />;
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="ml-2 h-4 w-4 text-neon-purple transition-all duration-300" />
    ) : (
      <ArrowDown className="ml-2 h-4 w-4 text-neon-purple transition-all duration-300" />
    );
  };

  if (adminCheckLoading || profileLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col pt-16">
        <InteractiveParticleBackground />
        <div className="flex-1 flex items-center justify-center px-4">
          <Card className="w-full max-w-2xl border-neon-purple/20 bg-card/80 backdrop-blur-xl shadow-neon-purple-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Loader2 className="h-6 w-6 animate-spin text-neon-purple" />
                <div>
                  <Skeleton className="h-8 w-48 mb-2" />
                  <Skeleton className="h-4 w-64" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col pt-16">
        <InteractiveParticleBackground />
        
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <div className={`w-full max-w-md relative z-10 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'
          }`}>
            <Card className="border-red-500/20 bg-card/80 backdrop-blur-xl shadow-lg shadow-red-500/10 hover:shadow-red-500/20 transition-all duration-700">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center animate-pulse-glow-error">
                  <ShieldAlert className="h-8 w-8 text-red-500" />
                </div>
                <CardTitle className="text-2xl font-black text-red-500">
                  ACCESS DENIED
                </CardTitle>
                <CardDescription className="text-base">
                  {!isAuthenticated
                    ? 'You must be logged in to access the admin dashboard.'
                    : 'You do not have permission to access this page. Admin access required.'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  variant="outline"
                  onClick={() => navigate({ to: '/' })}
                  className="w-full border-neon-purple/30 hover:border-neon-purple hover:bg-neon-purple/10 transition-all duration-500 hover:scale-105"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-16">
      <InteractiveParticleBackground />
      
      {/* Ambient light pulses */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/15 rounded-full blur-[120px] animate-pulse-glow-ambient" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/15 rounded-full blur-[120px] animate-pulse-glow-ambient-delayed" />
      </div>
      
      <ProfileSetupModal open={showProfileSetup} />

      <div className="flex-1 px-4 py-12 relative z-10">
        <div className={`max-w-7xl mx-auto transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-black mb-2">
                <span className="bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent drop-shadow-glow">
                  ADMIN DASHBOARD
                </span>
              </h1>
              <p className="text-muted-foreground">Manage and monitor rank submissions</p>
            </div>
            <Button
              variant="ghost"
              onClick={() => navigate({ to: '/' })}
              className="text-muted-foreground hover:text-neon-purple transition-all duration-500 hover:scale-105"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </div>

          {/* Analytics Section */}
          {analyticsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Card className="border-neon-purple/30 bg-card/80 backdrop-blur-xl">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-10 w-10 rounded-lg" />
                  </div>
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-10 w-24 mb-2" />
                  <Skeleton className="h-4 w-40" />
                </CardContent>
              </Card>
              <Card className="border-neon-blue/30 bg-card/80 backdrop-blur-xl">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-10 w-10 rounded-lg" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-full" />
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : analyticsError ? (
            <Alert className="mb-8 border-red-500/30 bg-red-500/10 animate-fade-in">
              <AlertCircle className="h-4 w-4 text-red-500" />
              <AlertDescription className="text-red-500 ml-2">
                Failed to load analytics data. Please try refreshing the page.
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => refetchAnalytics()}
                  className="ml-4 text-red-500 hover:text-red-400 transition-all duration-300"
                >
                  Retry
                </Button>
              </AlertDescription>
            </Alert>
          ) : analyticsData ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 animate-fade-in-up">
              {/* Total Orders Card */}
              <Card className="border-neon-purple/30 bg-gradient-to-br from-neon-purple/10 to-neon-blue/10 backdrop-blur-xl shadow-lg shadow-neon-purple/20 hover:shadow-neon-purple/40 transition-all duration-700 hover:scale-[1.03] group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-bold text-muted-foreground group-hover:text-neon-purple transition-colors duration-500">
                      Total Orders
                    </CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-neon-purple to-neon-blue flex items-center justify-center shadow-lg shadow-neon-purple/50 group-hover:scale-110 transition-transform duration-500">
                      <Package className="h-5 w-5 text-white" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent drop-shadow-glow">
                    {analyticsData.totalOrders.toString()}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    All-time rank purchases
                  </p>
                </CardContent>
              </Card>

              {/* Daily Orders Card */}
              <Card className="border-neon-blue/30 bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 backdrop-blur-xl shadow-lg shadow-neon-blue/20 hover:shadow-neon-blue/40 transition-all duration-700 hover:scale-[1.03] group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-bold text-muted-foreground group-hover:text-neon-blue transition-colors duration-500">
                      Daily Breakdown
                    </CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center shadow-lg shadow-neon-blue/50 group-hover:scale-110 transition-transform duration-500">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {sortedDailyCounts.length > 0 ? (
                    <div className="space-y-2 max-h-24 overflow-y-auto scrollbar-thin scrollbar-thumb-neon-purple/50 scrollbar-track-transparent">
                      {sortedDailyCounts.slice(0, 5).map(([day, count]) => (
                        <div key={day} className="flex items-center justify-between text-sm hover:bg-neon-blue/5 p-1 rounded transition-all duration-300 hover:translate-x-1">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-neon-blue" />
                            <span className="text-muted-foreground">{formatDayKey(day)}</span>
                          </div>
                          <span className="font-bold text-neon-blue">{count.toString()}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No daily data available</p>
                  )}
                </CardContent>
              </Card>
            </div>
          ) : null}

          {/* Orders Table */}
          <Card className="border-neon-purple/20 bg-card/80 backdrop-blur-xl shadow-lg shadow-neon-purple/10 hover:shadow-neon-purple/20 transition-all duration-700 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-neon-purple to-neon-blue flex items-center justify-center shadow-lg shadow-neon-purple/50 animate-float-subtle">
                  <Database className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-3xl font-black">
                    <span className="bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent drop-shadow-glow">
                      ORDER SUBMISSIONS
                    </span>
                  </CardTitle>
                  <CardDescription className="text-base">
                    Detailed view of all rank purchases
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {analyticsLoading ? (
                <div className="space-y-3">
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                </div>
              ) : analyticsError ? (
                <Alert className="border-red-500/30 bg-red-500/10">
                  <AlertCircle className="h-4 w-4 text-red-500" />
                  <AlertDescription className="text-red-500 ml-2">
                    Failed to load submissions data. Please try refreshing the page.
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => refetchAnalytics()}
                      className="ml-4 text-red-500 hover:text-red-400 transition-all duration-300"
                    >
                      Retry
                    </Button>
                  </AlertDescription>
                </Alert>
              ) : !analyticsData?.submissions || analyticsData.submissions.length === 0 ? (
                <Alert className="border-neon-purple/20 bg-background/50">
                  <Database className="h-4 w-4 text-neon-purple" />
                  <AlertDescription className="text-center py-8 ml-2">
                    No submissions yet. Submissions will appear here when users purchase ranks.
                  </AlertDescription>
                </Alert>
              ) : (
                <>
                  {/* Search Filter */}
                  <div className="mb-6">
                    <div className="relative group">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-neon-purple transition-colors duration-500" />
                      <Input
                        type="text"
                        placeholder="Search by username, Discord ID, WhatsApp, or date..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 border-neon-purple/30 focus:border-neon-purple focus:shadow-neon-glow bg-background/50 backdrop-blur-sm transition-all duration-500"
                      />
                    </div>
                  </div>

                  {/* Table */}
                  <div className="rounded-lg border border-neon-purple/20 overflow-hidden shadow-neon-glow">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-neon-purple/5 hover:bg-neon-purple/10 transition-colors duration-300">
                            <TableHead 
                              className="font-bold text-neon-purple cursor-pointer hover:text-neon-blue transition-all duration-300 select-none hover:scale-105"
                              onClick={() => handleSort('id')}
                            >
                              <div className="flex items-center">
                                ID
                                <SortIcon field="id" />
                              </div>
                            </TableHead>
                            <TableHead 
                              className="font-bold text-neon-purple cursor-pointer hover:text-neon-blue transition-all duration-300 select-none hover:scale-105"
                              onClick={() => handleSort('username')}
                            >
                              <div className="flex items-center">
                                Minecraft Username
                                <SortIcon field="username" />
                              </div>
                            </TableHead>
                            <TableHead 
                              className="font-bold text-neon-purple cursor-pointer hover:text-neon-blue transition-all duration-300 select-none hover:scale-105"
                              onClick={() => handleSort('discordId')}
                            >
                              <div className="flex items-center">
                                Discord ID
                                <SortIcon field="discordId" />
                              </div>
                            </TableHead>
                            <TableHead 
                              className="font-bold text-neon-purple cursor-pointer hover:text-neon-blue transition-all duration-300 select-none hover:scale-105"
                              onClick={() => handleSort('whatsappNumber')}
                            >
                              <div className="flex items-center">
                                WhatsApp Number
                                <SortIcon field="whatsappNumber" />
                              </div>
                            </TableHead>
                            <TableHead 
                              className="font-bold text-neon-purple cursor-pointer hover:text-neon-blue transition-all duration-300 select-none hover:scale-105"
                              onClick={() => handleSort('timestamp')}
                            >
                              <div className="flex items-center">
                                Submission Date
                                <SortIcon field="timestamp" />
                              </div>
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredAndSortedSubmissions.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                No submissions match your search criteria.
                              </TableCell>
                            </TableRow>
                          ) : (
                            filteredAndSortedSubmissions.map(([id, submission]) => (
                              <TableRow 
                                key={id.toString()} 
                                className="hover:bg-neon-purple/5 transition-all duration-300 hover:translate-x-1"
                              >
                                <TableCell className="font-mono text-sm text-muted-foreground">
                                  #{id.toString()}
                                </TableCell>
                                <TableCell className="font-medium">{submission.username}</TableCell>
                                <TableCell>{submission.discordId}</TableCell>
                                <TableCell>{submission.whatsappNumber}</TableCell>
                                <TableCell className="text-sm text-muted-foreground">
                                  {formatDate(submission.timestamp)}
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="mt-6 flex items-center justify-between text-sm text-muted-foreground flex-wrap gap-2">
                    <div>
                      Showing <span className="font-bold text-neon-purple">{filteredAndSortedSubmissions.length}</span> of{' '}
                      <span className="font-bold text-neon-purple">{analyticsData.submissions.length}</span> submissions
                    </div>
                    {searchQuery && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSearchQuery('')}
                        className="text-neon-purple hover:text-neon-blue hover:bg-neon-purple/10 transition-all duration-500 hover:scale-105"
                      >
                        Clear Filter
                      </Button>
                    )}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
