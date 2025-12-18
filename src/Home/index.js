import {Component} from 'react'
import {IoSearch} from 'react-icons/io5'
import {MdDelete} from 'react-icons/md'
import './index.css'

class Home extends Component {
  state = {
    searchInput: '',
    trackList: [],
  }

  componentDidMount() {
    const {initialTracksList} = this.props
    this.setState({trackList: initialTracksList})
  }

  onSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onDeleteSong = id => {
    this.setState(prevState => ({
      trackList: prevState.trackList.filter(each => each.id !== id),
    }))
  }

  render() {
    const {searchInput, trackList} = this.state

    const filteredTracks = trackList.filter(each =>
      each.name.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
      <div className="bg-container-home">
        <div className="top-container">
          <h1 className="singer-name">Ed Sheeran</h1>
          <p>Singer</p>
        </div>

        <div className="subtitle-searchDiv-div">
          <div className="text-search-div">
            <h2>Songs Playlist</h2>
            <div className="input-icon-div">
              <input
                type="search"
                className="search-input"
                placeholder="Search"
                value={searchInput}
                onChange={this.onSearchInput}
              />
              <IoSearch className="search-icon" />
            </div>
          </div>
        </div>

        {filteredTracks.length !== 0 ? (
          <ul className="bottom-div">
            {filteredTracks.map(each => (
              <li key={each.id} className="music-list-div">
                <div className="image-title-div">
                  <img src={each.imageUrl} alt="track" className="image" />
                  <div className="name-genre-div">
                    <p className="name">{each.name}</p>
                    <p className="genre">{each.genre}</p>
                  </div>
                </div>

                <div className="duration-deleteIcon-div">
                  <p className="duration">{each.duration}</p>
                  <button
                    type="button"
                    className="button"
                    data-testid="delete"
                    onClick={() => this.onDeleteSong(each.id)}
                  >
                    <MdDelete className="deleteIcon" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="notFound-div">No Songs Found</p>
        )}
      </div>
    )
  }
}

export default Home
