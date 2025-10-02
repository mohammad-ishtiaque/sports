const { matches, Match } = require('./Match');

const matchesController = {

  getUpcomingMatches: (req, res) => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      let upcomingMatches = matches.filter(match => 
        match.date >= today && match.isUpcoming()
      );

  
      const { teamA, teamB } = req.query;
      if (teamA) {
        upcomingMatches = upcomingMatches.filter(match => 
          match.teamA.toLowerCase().includes(teamA.toLowerCase())
        );
      }
      if (teamB) {
        upcomingMatches = upcomingMatches.filter(match => 
          match.teamB.toLowerCase().includes(teamB.toLowerCase())
        );
      }


      if (upcomingMatches.length === 0) {
        return res.status(404).json({
          message: "No upcoming matches available"
        });
      }


      const limit = parseInt(req.query.limit) || 10;
      const offset = parseInt(req.query.offset) || 0;
      
      const paginatedMatches = upcomingMatches.slice(offset, offset + limit);

  
      const data = paginatedMatches.map(match => match.toJSON());

      res.json({
        data,
        meta: {
          pagination: {
            page: Math.floor(offset / limit) + 1,
            pageSize: limit,
            pageCount: Math.ceil(upcomingMatches.length / limit),
            total: upcomingMatches.length
          }
        }
      });

    } catch (error) {
      res.status(500).json({
        message: "Internal server error",
        error: error.message
      });
    }
  },


  getAllMatches: (req, res) => {
    const data = matches.map(match => match.toJSON());
    res.json({ data });
  },

  getMatchById: (req, res) => {
    try {
      const { id } = req.params;
      const match = matches.find(m => m.id === id);
      
      if (!match) {
        return res.status(404).json({
          message: "Match not found"
        });
      }

      res.json({ data: match.toJSON() });
    } catch (error) {
      res.status(500).json({
        message: "Internal server error",
        error: error.message
      });
    }
  },


  createMatch: (req, res) => {
    try {
      const { teamA, teamB, date, score } = req.body;
      
      if (!teamA || !teamB || !date) {
        return res.status(400).json({
          message: "teamA, teamB, and date are required fields"
        });
      }

      const newMatch = Match.create({
        teamA,
        teamB,
        date,
        score
      });

      matches.push(newMatch);

      res.status(201).json({
        data: newMatch.toJSON(),
        message: "Match created successfully"
      });
    } catch (error) {
      res.status(500).json({
        message: "Internal server error",
        error: error.message
      });
    }
  }
};

module.exports = matchesController;