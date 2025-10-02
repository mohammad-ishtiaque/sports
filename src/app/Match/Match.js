class Match {
    constructor(id, teamA, teamB, date, score = null) {
      this.id = id;
      this.teamA = teamA;
      this.teamB = teamB;
      this.date = new Date(date);
      this.score = score;
      this.createdAt = new Date();
      this.updatedAt = new Date();
    }
  
    
    isUpcoming() {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return this.date >= today;
    }
  
    
    toJSON() {
      return {
        id: this.id,
        attributes: {
          teamA: this.teamA,
          teamB: this.teamB,
          date: this.date.toISOString(),
          score: this.score,
          createdAt: this.createdAt.toISOString(),
          updatedAt: this.updatedAt.toISOString()
        }
      };
    }
  
    // Static method to create from data
    static create(data) {
      const id = data.id || Math.random().toString(36).substr(2, 9);
      return new Match(
        id,
        data.teamA,
        data.teamB,
        data.date,
        data.score
      );
    }
  }
  
  // Sample data (in production, this would be a database)
  const matches = [
    Match.create({
      teamA: 'Los Angeles Lakers',
      teamB: 'Golden State Warriors', 
      date: '2025-02-15T19:00:00Z'
    }),
    Match.create({
      teamA: 'Boston Celtics',
      teamB: 'Miami Heat',
      date: '2025-02-16T20:30:00Z'
    }),
    Match.create({
      teamA: 'Chicago Bulls',
      teamB: 'New York Knicks',
      date: '2025-10-15T18:00:00Z',
      score: '102-98'
    }),
    Match.create({
      teamA: 'Toronto Raptors', 
      teamB: 'Brooklyn Nets',
      date: '2025-02-20T19:30:00Z'
    })
  ];
  
  module.exports = {
    Match,
    matches
  };